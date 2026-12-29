# QuickStore

Open a game's Steam Store page straight from your Steam Deck library. Select the cart beside the controller button and press **A**. Press **B** to return to the game.

![Mad Max library page with the cart selected to the left of the controller button](docs/quickstore.jpg)

## Install

1. Install [Decky Loader](https://decky.xyz/) on your Steam Deck.
2. In Desktop Mode, [download QuickStore-Decky.zip](https://github.com/Kristijan22/decky-quickstore/releases/latest/download/QuickStore-Decky.zip) to Downloads. Leave it zipped.
3. Return to Gaming Mode. Open Decky settings and enable Developer Mode under General.
4. Under Developer, choose **Install Plugin from ZIP File**, select the downloaded ZIP and confirm.
5. Open a Steam game in your library. If the page was already open, leave it and open it again.

QuickStore is distributed independently. To update, repeat the installation with the latest ZIP. To remove it, uninstall QuickStore in Decky's plugin settings.

## Compatibility

QuickStore skips non-Steam shortcuts and mods. It uses Steam's game details interface, which can change with client updates. If the cart disappears, [report an issue](https://github.com/Kristijan22/decky-quickstore/issues) with your Steam client and Decky versions.

The plugin runs entirely in the frontend. It requires no CSS Loader theme, backend service or configuration.

## Build

With Node.js 22, pnpm 9, Bash and zip installed, run the following from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm run package
```

The installer is written to `QuickStore-Decky.zip`. For releases, update the version in package.json and push main. Run `bash release.sh` with the GitHub CLI signed in to build, tag and publish the ZIP.

## License

[BSD 3-Clause](LICENSE) · [Third-party notices](licenses/NOTICE.md)
