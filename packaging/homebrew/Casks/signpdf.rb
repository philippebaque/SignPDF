# frozen_string_literal: true

cask "signpdf" do
  arch arm: "arm64", intel: "x64"

  version "1.0.0"
  sha256 arm:   "dbc37f441c3f1230b876b3039a91b2eb0050ca00dd1e9644b31b92afcfbec5a9",
         intel: "f6a537977a785ed0285a756d30e2e2a58e370936add4b03132151356c0a195b"

  url "https://github.com/philippebaque/SignPDF/releases/download/v#{version}/SignPDF-#{version}-mac-#{arch}.dmg"
  name "SignPDF"
  desc "Place visual signature images onto PDF pages with background removal"
  homepage "https://github.com/philippebaque/SignPDF"

  livecheck do
    url :url
    strategy :github_latest
  end

  depends_on :macos

  app "SignPDF.app"

  zap trash: [
    "~/Library/Application Support/SignPDF",
    "~/Library/Preferences/com.philippebaque.signpdf.plist",
    "~/Library/Saved Application State/com.philippebaque.signpdf.savedState",
  ]

  caveats <<~EOS
    This app is not notarized with an Apple Developer ID.
    If macOS Gatekeeper blocks the first launch, run:
      xattr -cr "/Applications/SignPDF.app"
  EOS
end
