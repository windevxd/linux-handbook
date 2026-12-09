# linux troubleshooting

## broken packages

run `sudo apt --fix-broken install` to fix broken dependencies

## package not found

run `sudo apt update` and check the package name

## permission denied

check file permissions using `ls -l`

## slow system

use `top` to check which processes are using the most resources

## disk space issues

run `df -h` to check available storage

## appimage not opening

run `chmod +x filename.AppImage` to make it executable

## checking system errors

use `journalctl -p err -b` to view errors from the current boot

## checking internet connectivity

run `ping -c 4 1.1.1.1` to test connectivity
