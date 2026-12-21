import SwiftUI
import WebKit

struct ContentView: View {
    var body: some View {
        WebView()
            .ignoresSafeArea()
    }
}

struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let webView = WKWebView()
        webView.load(URLRequest(
            url: URL(string: "https://amerabas708-pixel.github.io/USER-HUNTER/")!
        ))
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {}
}
