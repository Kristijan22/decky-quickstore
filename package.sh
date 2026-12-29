set -eu
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
out="$PWD/QuickStore-Decky.zip"
plugin="$stage/QuickStorePlugin"
mkdir -p "$plugin/dist"
cp -R LICENSE licenses package.json plugin.json "$plugin/"
cp dist/index.js "$plugin/dist/"
cp -R node_modules/@decky/api/src "$plugin/licenses/decky-api-source"
(cd "$stage" && zip -qr QuickStore-Decky.zip QuickStorePlugin)
mv "$stage/QuickStore-Decky.zip" "$out"
