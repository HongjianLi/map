echo "Script started"
set RARLINUX_ROOT="C:\Program Files\WinRAR"
set YYYYMMDD=%date:~6,4%%date:~3,2%%date:~0,2%
echo %date% %time%
cd weather
echo %date% %time%
for %%d in (city county province) do (
	cd %%d
	echo %date% %time%
	%RARLINUX_ROOT%\WinRAR.exe a -idcnp forecast%YYYYMMDD%.rar forecast
	echo %date% %time%
	cd ..
)
cd ..
echo %date% %time%
echo "Script completed"
