Installing RestroBro on Windows
=================================

You need: Windows 10 (version 1809 or newer) or Windows 11, about 4 GB of free disk space,
and an internet connection for the first install (it may need to add a small Microsoft component).

1. Keep these three files together in one folder (for example Downloads):
      RestroBro.msix
      Install-RestroBro.ps1
      Install-RestroBro.cmd
   If you downloaded a .zip, right-click it and choose "Extract All" first. Do not run the files from inside the zip.

2. Double-click  Install-RestroBro.cmd
   Windows will ask for permission once ("Do you want to allow this app to make changes?"). Choose Yes.
   This is needed only to tell Windows that the RestroBro package is trusted.

3. Wait for "Installed". RestroBro opens by itself.

4. On the welcome screen choose:
      "Start on this computer"            for a new restaurant (nothing else to set up), or
      "Connect to my existing server"     if your restaurant already runs RestroBro elsewhere.
   The very first start prepares the database. It takes about 2 to 5 minutes, only once. Leave the window open.

Updating: run Install-RestroBro.cmd again with the newer RestroBro.msix. Your data is kept.
Uninstalling: Settings > Apps > RestroBro > Uninstall.

If something goes wrong
-----------------------
"Not enough free disk space"   Free some space and run the installer again.
"Windows does not trust ..."   Right-click Install-RestroBro.cmd and choose "Run as administrator".
"A different version is installed"   Uninstall RestroBro from Settings > Apps, then run the installer again.
"RestroBro is running"       Close it, also from the system tray (near the clock), then run the installer again.
A blank window                 1. Update to the newest RestroBro.msix (run Install-RestroBro.cmd again): it checks and repairs its own
                               program files on every start.
                               2. Still blank: double-click Repair-RestroBro.cmd, then open RestroBro. This rebuilds only the program
                               files; your database, restaurant records and uploaded files are not touched.
                               3. Still blank: install the Microsoft Edge WebView2 Runtime: https://go.microsoft.com/fwlink/p/?LinkId=2124703
Anything else                  Send the red error text and the "Error code" line shown in the installer window to support.

FIRST-TIME SETUP: when you create the owner account, RestroBro asks for a setup token. Open the file
  setup-token.txt
in the RestroBro data folder (next to backend.env) and paste its contents. The file is deleted once the owner exists.
