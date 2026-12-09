# installing linux mint

a simple installation guide for linux mint cinnamon

## requirements

- 4gb of ram recommended
- 20gb of storage minimum but 100gb recommended
- an 8gb usb drive
- internet connection recommended

## 1 - download linux mint

download the iso from the official website

[download linux mint](https://linuxmint.com/download.php)

there are 3 desktop editions available

- cinnamon - modern and feature rich
- mate - traditional desktop
- xfce - lightweight and simple

## 2 - create a bootable usb

use balena etcher to write the iso to your usb drive

[download etcher](https://etcher.balena.io/)

![etcher](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/etcher.png)

if you already use linux mint you can use usb image writer instead

![usb image writer](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/mintstick.png)

**everything on the selected usb drive will be erased**

## 3 - boot from the usb

restart your computer and open the boot menu

select your usb drive and start linux mint

![boot menu](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/grub-efi.png)

## 4 - live desktop

you can try linux mint without installing it

double click install linux mint when you are ready

![live desktop](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/cinnamon.png)

## 5 - language

select your preferred language

![language](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-language.png)

## 6 - internet connection

connect to your wifi or continue offline

![internet](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-internet.png)

## 7 - multimedia codecs

enable multimedia codecs for better audio and video support

![codecs](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-codecs.png)

## 8 - installation type

choose how you want to install linux mint

- erase disk for a fresh installation
- install alongside for dual boot when available
- something else for manual partitioning

**back up your important files before continuing**

![installation type](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-install.png)

## 9 - manual partitioning

skip this step unless you want to manage partitions yourself

![partitioning](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-partition.png)

## 10 - timezone

select your timezone

![timezone](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-timezone.png)

## 11 - keyboard layout

select the layout that matches your keyboard

![keyboard](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-keyboard.png)

## 12 - create your account

enter your username computer name and password

![account](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-user.png)

## 13 - installation

wait for the installation to finish

![installation](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-slideshow.png)

## 14 - restart

restart your computer and remove the usb when asked

![finished](https://raw.githubusercontent.com/linuxmint/doc-installation-guide/master/docs/images/installer-finished.png)

## 15 - update your system

open the terminal and run

```bash
sudo apt update
sudo apt upgrade
```

## 16 - additional drivers

open driver manager from the application menu and check for recommended drivers

## useful resources

- [official website](https://linuxmint.com/)
- [official documentation](https://linuxmint-installation-guide.readthedocs.io/)
- [community forums](https://forums.linuxmint.com/)

## credits

screenshots from the [official linux mint documentation repository](https://github.com/linuxmint/doc-installation-guide)

[back to installation guides](../installation.md)
