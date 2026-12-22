package com.bdcorp.survive;

import android.os.Bundle;
import android.webkit.WebSettings;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        hardenWebViewSettings();
    }

    /**
     * Defensively blocks mixed content and file URL cross-origin access on all API levels.
     */
    @SuppressWarnings("deprecation")
    private void hardenWebViewSettings() {
        if (this.bridge == null || this.bridge.getWebView() == null) {
            return;
        }
        WebSettings settings = this.bridge.getWebView().getSettings();
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
    }
}
