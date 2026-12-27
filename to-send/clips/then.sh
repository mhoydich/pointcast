# when the first two workers are done, film the fifteen new cards with the copy that knows them
cd /home/claude/work/clips
while pgrep -f "^python3 -u batch.py$" > /dev/null; do sleep 8; done
export FROZEN=/home/claude/work/frozen2 PORT=8797 QUEUE=queue2.txt
python3 -u batch.py > b3.log 2>&1 &
sleep 6; python3 -u batch.py > b4.log 2>&1 &
wait; tail -n 1 b3.log b4.log | cut -c1-80
