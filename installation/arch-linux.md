# installing arch linux

a simple guide to installing arch linux using the built in archinstall installer

arch linux is a rolling release distribution that gives you more control over your system

## requirements

- a 64 bit processor
- 4gb of ram recommended
- 20gb of storage or more
- an 8gb usb drive
- a working internet connection

## 1 - download arch linux

download the latest iso from the official arch linux website

[download arch linux](https://archlinux.org/download/)

## 2 - create a bootable usb

use rufus on windows or balena etcher on linux

select the downloaded iso and your usb drive

start writing the image and wait until it finishes

**everything on the selected usb drive will be erased**

## 3 - boot from the usb

restart your computer and open the boot menu

select your usb drive and choose the arch linux install medium

the system will boot into a terminal instead of a graphical desktop

## 4 - connect to the internet

if you are using ethernet your connection should work automatically

for wifi run

```bash
iwctl
```

list your wireless devices

```bash
device list
```

scan for available networks

```bash
station wlan0 scan
station wlan0 get-networks
```

connect to your network

```bash
station wlan0 connect "network name"
```

replace wlan0 with your actual wireless device name if needed

type exit when connected

test your connection

```bash
ping -c 4 archlinux.org
```

## 5 - start archinstall

run the following command

```bash
archinstall
```

use the arrow keys and enter to navigate through the installer

## 6 - language and region

select your preferred language and keyboard layout

choose a nearby mirror region for downloading packages

## 7 - disk configuration

open disk configuration and select partitioning

for a fresh installation choose the automatic partitioning option

select the correct drive and choose ext4 as the filesystem

**automatic partitioning can erase everything on the selected drive**

if you want to keep another operating system use the official dual boot documentation instead

## 8 - bootloader and kernel

select grub as your bootloader

select the standard linux kernel

you can also choose linux-lts if you prefer a long term support kernel

## 9 - hostname

choose a name for your computer

for example

```text
archlinux
```

## 10 - user account

open the authentication settings

create a username and password

give your user sudo permissions so you can manage the system

## 11 - desktop environment

open profile and select desktop

choose the desktop environment you want to install

- gnome
- kde plasma
- xfce
- cinnamon
- mate
- lxqt

gnome and kde plasma are good options for beginners

select the appropriate graphics driver for your hardware

## 12 - audio

select pipewire for audio support

## 13 - network configuration

select networkmanager so you can manage internet connections from your desktop

## 14 - timezone

select your timezone and leave automatic time synchronization enabled

## 15 - install arch linux

review all your settings before selecting install

make sure the correct storage drive is selected

confirm the installation and wait for the packages to finish downloading

## 16 - restart

once the installation is complete select reboot

remove the usb drive and boot into your new arch linux system

## after installation

update your system

```bash
sudo pacman -Syu
```

install applications using pacman

```bash
sudo pacman -S package-name
```

search for available packages

```bash
pacman -Ss package-name
```

arch linux is a rolling release so remember to keep your system updated

## manual installation

if you prefer installing arch linux manually without archinstall follow the official installation guide

[manual installation guide](https://wiki.archlinux.org/title/Installation_guide)

## useful resources

- [arch linux website](https://archlinux.org/)
- [arch wiki](https://wiki.archlinux.org/)
- [arch linux forums](https://bbs.archlinux.org/)
- [archinstall documentation](https://wiki.archlinux.org/title/archinstall)
- [arch package database](https://archlinux.org/packages/)
- [arch user repository](https://aur.archlinux.org/)

## illustrated installation guide

[installation guide with screenshots](https://guides.frame.work/Guide/Arch%2BLinux%2Bon%2Bthe%2BFramework%2BDesktop/416)

## credits

illustrated installation reference by matt hartley and contributors from framework

technical references from the arch wiki and archinstall documentation

[back to installation guides](../installation.md)
