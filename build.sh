cd "$(dirname "$0")/src"
F="data.js events.js teen1.js pers.js engine.js teen2.js teen3.js teen4.js teen5.js school.js adult1.js adult2.js adult3.js love2.js"
[ -f magic.js ] && F="$F magic.js"
[ -f mschool.js ] && F="$F mschool.js"
[ -f talents.js ] && F="$F talents.js"
[ -f felisari.js ] && F="$F felisari.js"
F="$F royal.js beauty.js health.js rivals.js admire.js fdate.js kids.js travel.js fame.js crime.js moving.js kidedu.js love3.js secrets.js history.js business.js sibs.js jobs2.js"
[ -f letters.js ] && F="$F letters.js"
[ -f holidays.js ] && F="$F holidays.js"
[ -f hobbies2.js ] && F="$F hobbies2.js"
[ -f women.js ] && F="$F women.js"
for x in friends2 pets family2 diff voice2 notes work2 fdeath hangout; do [ -f $x.js ] && F="$F $x.js"; done
[ -f future.js ] && F="$F future.js"
F="$F render.js"
{ echo '{'; cat $F; echo '}'; } > /tmp/g2.js && node --check /tmp/g2.js || exit 1
{ cat head.html; echo '<script>{'; cat $F; echo '}</script></body></html>'; } > ../index.html
echo "built: $F"
