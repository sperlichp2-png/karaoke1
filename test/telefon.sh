# Spustí appku ve virtuálním telefonu, vybere písničku přes YouTube, pustí tři videa a uloží snímky a chyby
O=/tmp/vysl; mkdir -p $O; P=cz.sperlich.karaoke
adb install -r app/build/outputs/apk/debug/app-debug.apk; adb shell pm grant $P android.permission.RECORD_AUDIO; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 10; adb exec-out screencap -p > $O/1.png
adb shell input tap 405 2270; sleep 3; adb exec-out screencap -p > $O/1b.png; adb shell input tap 500 650; sleep 20; adb exec-out screencap -p > $O/2.png
adb shell input tap 500 1100; sleep 15; adb exec-out screencap -p > $O/3.png
n=4; for v in TSAmBKcdujY M7lc1UVf-VE GBB7iCoq3BE; do adb shell am start -n $P/.MainActivity -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT https://youtu.be/$v; sleep 15; adb exec-out screencap -p > $O/$n.png; n=$((n+1)); done
adb shell input keyevent 4; sleep 4; adb exec-out screencap -p > $O/7.png; adb shell input keyevent 3; sleep 1; adb shell pidof $P > $O/bezi.txt; timeout 30 adb logcat -d -b crash > $O/crash.txt; timeout 30 adb logcat -d | grep -iE "chromium|aaudio|AndroidRuntime|yt chyba" | tail -300 > $O/log.txt
