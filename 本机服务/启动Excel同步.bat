@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
if exist "%~dp0ProcessEngineerWorkbench.exe" (
  "%~dp0ProcessEngineerWorkbench.exe" --offline --excel-sync
  goto end
)
if defined WORKBENCH_PYTHON (
  "%WORKBENCH_PYTHON%" -u "%~dp0local_service\launcher.py" --offline --excel-sync
) else (
  where py >nul 2>nul
  if not errorlevel 1 (
    py -3 -u "%~dp0local_service\launcher.py" --offline --excel-sync
  ) else (
    python -u "%~dp0local_service\launcher.py" --offline --excel-sync
  )
)
:end
echo.
echo 离线服务已结束。数据请通过工作台的保存或另存为保留。
pause
