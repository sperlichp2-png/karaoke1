# Spustí appku ve virtuálním telefonu, pustí písničku a uloží snímky a chyby
O=/tmp/vysl; mkdir -p $O; P=cz.sperlich.karaoke
adb install -r app/build/outputs/apk/debug/app-debug.apk; adb shell pm grant $P android.permission.RECORD_AUDIO; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 10; adb exec-out screencap -p > $O/1.png
adb shell input tap 300 480; sleep 15; adb exec-out screencap -p > $O/2.png
adb shell am start -n $P/.MainActivity -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT https://youtu.be/TSAmBKcdujY; sleep 15; adb exec-out screencap -p > $O/3.png
adb shell pidof $P > $O/bezi.txt; timeout 30 adb logcat -d -b crash > $O/crash.txt; timeout 30 adb logcat -d | grep -iE "sperlich|chromium|aaudio|AndroidRuntime" | tail -200 > $O/log.txt
