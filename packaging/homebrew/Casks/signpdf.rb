# frozen_string_literal: true

cask "signpdf" do
  arch arm: "arm64", intel: "x64"

  version "1.0.2"
  sha256 arm:   "6e99cbde0ff82ea190959e5209df0f2dd37c14c40588f2ec84a0a14b3721053b",
         intel: "a1cce375d093e6b0e826fc734810e6eb5e46d56067913b0a54352db97053c010"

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
