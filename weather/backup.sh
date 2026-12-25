#!/usr/bin/env bash
echo "$(date +"%F %T.%N") Script started"
export RARLINUX_ROOT=~/rarlinux-x64-7.30
echo "$(date +"%F %T.%N") cd weather"
cd weather
for dir in city county province
do
	echo "$(date +"%F %T.%N") cd $dir"
	cd $dir
	echo "$(date +"%F %T.%N") rar a -idcnp forecast$(date +%Y%m%d).rar forecast"
	$RARLINUX_ROOT/rar a -idcnp forecast$(date +%Y%m%d).rar forecast
	echo "$(date +"%F %T.%N") cd .."
	cd ..
done
echo "$(date +"%F %T.%N") cd .."
cd ..
echo "$(date +"%F %T.%N") Script completed"
