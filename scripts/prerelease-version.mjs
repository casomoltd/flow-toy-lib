/**
 * Print this commit's prerelease version, such as `0.1.1-dev.3.gabc1234`.
 *
 * The base is the patch after the last release, so a prerelease sorts above
 * that release and below the next one. The sha keeps its `g` prefix because
 * semver refuses a numeric part with a leading zero, which a bare sha can be.
 */
import { execFileSync } from "node:child_process";

const DESCRIBED = /^v(\d+)\.(\d+)\.(\d+)-(\d+)-(g[0-9a-f]+)$/;

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).trim();

/** The same shape `git describe --long` gives, counted from v0.0.0. */
function describeBeforeFirstRelease() {
  const commits = git("rev-list", "--count", "HEAD");
  return `v0.0.0-${commits}-g${git("rev-parse", "--short", "HEAD")}`;
}

const hasRelease = git("tag", "--merged", "HEAD", "--list", "v*") !== "";
const described = hasRelease
  ? git("describe", "--tags", "--long", "--match", "v*")
  : describeBeforeFirstRelease();

const match = DESCRIBED.exec(described);
if (!match) throw new Error(`Can't read a version from "${described}"`);

const [, major, minor, patch, distance, sha] = match;
console.log(`${major}.${minor}.${Number(patch) + 1}-dev.${distance}.${sha}`);
