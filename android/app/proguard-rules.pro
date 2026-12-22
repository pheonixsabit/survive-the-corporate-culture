# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Preserve annotations, reflection metadata, and WebView JS bridge contracts under R8 full mode
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,JavascriptInterface
-keepattributes SourceFile,LineNumberTable

# Keep WebView @JavascriptInterface methods and their enclosing classes
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep Capacitor core, bridge, plugins, and app MainActivity
-keep class com.getcapacitor.** { *; }
-keep class com.bdcorp.survive.MainActivity { *; }
-keep public class * extends com.getcapacitor.Plugin { *; }

# Strip Kotlin coroutine debug probes in release builds
-assumenosideeffects class kotlinx.coroutines.debug.** { *; }
