// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const packagePrefix = 'MetaTraderAnalyzerBridge'

export function bridgePackageNames() {
  return {
    windows: `${packagePrefix}.exe`,
    mac: `${packagePrefix}-macOS-Wine.zip`,
    linux: `${packagePrefix}-Linux-Wine.tar.gz`,
    python: `${packagePrefix}.py`,
  }
}
