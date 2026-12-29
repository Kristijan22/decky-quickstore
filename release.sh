set -eu
test -z "$(git status --porcelain)" || { echo "Commit changes before releasing."; exit 1; }
version=$(node -p 'require("./package.json").version')
commit=$(git rev-parse HEAD)
test "$commit" = "$(git ls-remote origin refs/heads/main | cut -f1)" || { echo "Push main before releasing."; exit 1; }
pnpm install --frozen-lockfile
pnpm run package
unzip -tq QuickStore-Decky.zip
gh release create "v$version" QuickStore-Decky.zip --target "$commit" --title "QuickStore v$version" --generate-notes
