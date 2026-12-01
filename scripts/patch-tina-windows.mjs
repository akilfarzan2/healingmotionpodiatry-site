// Works around three problems in @tinacms/cli 4.0.x that break the dev server on Windows:
//  1. It builds its GraphQL query-file globs with backslashes. The patch makes them forward-slash paths.
//  2. When a glob matches no files (this site has no hand-written query files), the GraphQL loader
//     reports "Failed to parse the GraphQL document" instead of the "no files" message the CLI expects.
//     The patch treats that message as "no files" too.
//  3. Absolute globs with braces match nothing, so the generated client is empty. The patch passes a relative glob.
// Idempotent, and a no-op for the path fix on Linux and macOS. Runs after `npm install` (package.json "postinstall").
// Copied from the proven Click2gro build.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const file = join(process.cwd(), 'node_modules', '@tinacms', 'cli', 'dist', 'index.js');
if (!existsSync(file)) process.exit(0);

let source = readFileSync(file, 'utf8');
let changed = 0;

const slashMarker = '.replace(/\\\\/g, "/")';
for (const glob of ['"queries/**/*.{graphql,gql}"', '"*.{graphql,gql}"']) {
	const escaped = glob.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const pattern = new RegExp(`(${escaped}\\s*\\))(;)`);
	const match = pattern.exec(source);
	if (!match) continue;
	const tail = source.slice(match.index + match[1].length, match.index + match[1].length + slashMarker.length);
	if (tail === slashMarker) continue;
	source = source.replace(pattern, `$1${slashMarker}$2`);
	changed += 1;
}

const noFiles = '"Unable to find any GraphQL type definitions for the following pointers:"';
const noFilesPattern = new RegExp(`\\(e\\.message \\|\\| ""\\)\\.includes\\(\\s*${noFiles.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\)`);
const alsoParse = '(e.message || "").includes("Failed to parse the GraphQL document")';
if (!source.includes(alsoParse)) {
	const match = noFilesPattern.exec(source);
	if (match) {
		source = source.replace(noFilesPattern, `${match[0]} || ${alsoParse}`);
		changed += 1;
	}
}

// 3. On Windows an absolute glob that contains braces and a drive letter matches nothing, so the generated
//    query client comes out empty. A glob relative to the project root works everywhere.
const loadCall = 'result = await loadDocuments(globPath, {';
const relativeCall = 'result = await loadDocuments(path.relative(process.cwd(), globPath).split(path.sep).join("/"), {';
if (source.includes(loadCall)) {
	source = source.replace(loadCall, relativeCall);
	changed += 1;
}

if (changed > 0) {
	writeFileSync(file, source);
	process.stdout.write(`patched @tinacms/cli (${changed} changes)\n`);
}
