# installing debian

a simple guide to installing debian 13 trixie with a desktop environment

## requirements

- a compatible 64 bit processor
- 4gb of ram recommended
- 20gb of storage or more
- an 8gb usb drive
- internet connection

## preparation

download the netinst iso from the official debian website

[download debian](https://www.debian.org/distrib/)

use rufus on windows or balena etcher on linux to create a bootable usb

[download rufus](https://rufus.ie/)

[download etcher](https://etcher.balena.io/)

**back up your usb and important files before installing**

## 1 - boot from the usb

restart your computer and boot from your usb drive

select graphical install

![boot menu](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-boot-menu-uefi.png)

## 2 - language

choose the language you want to use

![language](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-select-language.png)

## 3 - location and keyboard

select your country and keyboard layout

![location](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-select-location.png)

## 4 - network configuration

connect to the internet and choose a name for your computer

you can leave the domain name empty for personal use

![hostname](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-hostname.png)

## 5 - root password

leave the root password empty if you want your normal account to have sudo access

![root password](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-root-password-sudo.png)

## 6 - create your account

enter your name username and password

![username](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-username.png)

## 7 - timezone

choose your local timezone

![timezone](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installer-timezone.png)

## 8 - partitioning method

choose how you want to configure your storage

- guided for automatic partitioning
- lvm for flexible storage management
- encrypted lvm for encrypted storage
- manual for custom partitions

**using the entire disk will erase its existing data**

![partitioning method](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-partition-method-lvm.png)

## 9 - select your disk

select the drive where you want to install debian

double check the drive name and capacity

![disk selection](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-partition-disk-select-usb-hidden.png)

## 10 - partition layout

choose all files in one partition for a simple setup

![partition layout](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-partition-scheme.png)

## 11 - confirm changes

review your partition settings before confirming

**do not continue if the installer is about to erase files you want to keep**

![confirm changes](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-write-changes-to-disk-yes.png)

## 12 - software selection

follow the package mirror prompts and choose your desktop environment

available desktop environments include

- gnome
- kde plasma
- cinnamon
- xfce
- mate
- lxde
- lxqt

keep debian desktop environment and standard system utilities selected

leave ssh server unchecked unless you specifically need it

![software selection](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-tasksel-gnome-desktop.png)

## 13 - finish installation

follow any bootloader prompts and wait for the installer to finish

remove the usb drive and restart your computer

![installation complete](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-installation-complete.png)

## 14 - debian desktop

log in using the account you created during installation

if you selected gnome you should see the welcome screen

![debian desktop](https://computingforgeeks.com/wp-content/uploads/2026/10/debian-13-gnome-welcome-first-login.png)

## after installation

update your system using the terminal

```bash
sudo apt update
sudo apt upgrade
```

install applications using the apt package manager

```bash
sudo apt install package-name
```

replace package-name with the package you want to install

## useful resources

- [official debian website](https://www.debian.org/)
- [debian documentation](https://www.debian.org/doc/)
- [debian wiki](https://wiki.debian.org/)
- [debian forums](https://forums.debian.net/)
- [official installation manual](https://www.debian.org/releases/trixie/amd64/)

## credits

installation screenshots by valentine cheronoh from computingforgeeks

- [original debian 13 installation guide](https://computingforgeeks.com/install-debian-step-by-step/)

screenshots show debian 13.7 and may look slightly different on other versions

all screenshots belong to their respective owners

[back to installation guides](../installation.md)
