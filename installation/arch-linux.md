# installing arch linux

a guide to installing arch linux using archinstall

unlike ubuntu and linux mint arch linux uses a terminal based installer instead of a traditional graphical installer

## requirements

- 64 bit processor
- 4gb of ram recommended
- 20gb of storage or more
- 8gb usb drive
- internet connection

make sure to back up your important files before installing

## 1 - download arch linux

download the latest iso from the official arch linux website

[download arch linux](https://archlinux.org/download/)

## 2 - create a bootable usb

use rufus on windows or balena etcher on linux

select the arch linux iso and your usb drive then start writing the image

if rufus asks which image mode to use select the recommended option

**everything on the selected usb drive will be erased**

![usb creation](https://d3t0tbmlie281e.cloudfront.net/igi/framework/hN2YQiRMnaCMbEnj.medium)

## 3 - boot from the usb

restart your computer and open the boot menu

select your usb drive and choose arch linux install medium

if the usb fails to boot check the secure boot requirements in the official arch wiki

![arch linux boot menu](https://d3t0tbmlie281e.cloudfront.net/igi/framework/3pR3vTRN4OoQoOcw.medium)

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

replace wlan0 with your actual wireless device name

type exit when connected

test your connection

```bash
ping -c 4 archlinux.org
```

![arch linux terminal](https://d3t0tbmlie281e.cloudfront.net/igi/framework/ENuUvTRNwCoQoOcw.medium)

## 5 - start archinstall

run

```bash
archinstall
```

use the arrow keys and enter to navigate through the installer

use space to select options where required

![archinstall main menu](https://d3t0tbmlie281e.cloudfront.net/igi/framework/GbfmvTRNyJoQoOcw.medium)

## 6 - language and region

select your preferred language and keyboard layout

open mirrors and repositories and choose a nearby region

![locale configuration](https://d3t0tbmlie281e.cloudfront.net/igi/framework/VOhBvTRNIWoQoOcw.medium)

## 7 - disk configuration

open disk configuration and select partitioning

for a fresh installation select the automatic partitioning option

select the correct drive and choose ext4 as your filesystem

**this can erase your entire drive including your existing operating system and personal files**

if you want to keep another operating system check the official dual boot documentation instead

![disk configuration](https://d3t0tbmlie281e.cloudfront.net/igi/framework/APEPvTRN4kK2W6xu.medium)

## 8 - bootloader and kernel

open the bootloader settings and select grub

select the standard linux kernel

you can also select linux-lts if you prefer a long term support kernel

![bootloader configuration](https://d3t0tbmlie281e.cloudfront.net/igi/framework/OOn1vTRNB3oQoOcw.medium)

## 9 - hostname and user account

choose a name for your computer

for example

```text
archlinux
```

open authentication and create your user account

choose a username and a strong password

give your user sudo permissions so you can manage the system

![user account configuration](https://d3t0tbmlie281e.cloudfront.net/igi/framework/PPM1vTRNiiCJvXnB.medium)

## 10 - desktop environment

open profile and select desktop

choose your preferred desktop environment

| desktop environment | description |
| --- | --- |
| gnome | modern and simple |
| kde plasma | highly customizable |
| xfce | lightweight and fast |
| cinnamon | traditional desktop |
| mate | simple and lightweight |
| lxqt | minimal resource usage |

select the appropriate graphics driver for your hardware

![desktop profile configuration](https://d3t0tbmlie281e.cloudfront.net/igi/framework/qbb5vTRNt4K2W6xu.medium)

## 11 - audio and network

open applications and select pipewire for audio support

enable bluetooth if you need it

open network configuration and select networkmanager

this allows you to manage internet connections from your desktop

## 12 - timezone

select your timezone and keep automatic time synchronization enabled

you can also add extra packages if you need them

## 13 - install arch linux

review all your settings before continuing

double check the selected storage drive

select install and confirm

wait until the installation is complete

## 14 - restart

select reboot system once the installation is complete

remove the usb drive and boot into your new arch linux system

![installation completed](https://d3t0tbmlie281e.cloudfront.net/igi/framework/YIRXvURNYKoQoOcw.medium)

## after installation

update your system

```bash
sudo pacman -Syu
```

install a package

```bash
sudo pacman -S package-name
```

remove a package

```bash
sudo pacman -R package-name
```

search for a package

```bash
pacman -Ss package-name
```

list installed packages

```bash
pacman -Q
```

arch linux is a rolling release distribution so make sure to update your system regularly

avoid partial system upgrades

## manual installation

if you want to install arch linux without archinstall follow the official installation guide

[manual installation guide](https://wiki.archlinux.org/title/Installation_guide)

## useful resources

- [arch linux website](https://archlinux.org/)
- [arch wiki](https://wiki.archlinux.org/)
- [arch linux forums](https://bbs.archlinux.org/)
- [archinstall documentation](https://wiki.archlinux.org/title/archinstall)
- [arch package database](https://archlinux.org/packages/)
- [arch user repository](https://aur.archlinux.org/)

## credits

screenshots by matt hartley and framework contributors

[original screenshot source](https://guides.frame.work/Guide/Arch+Linux+on+the+Framework+Desktop/416)

technical references from the arch wiki

screenshots may differ depending on your archinstall version and hardware

---

[back to installation guides](../installation.md)
