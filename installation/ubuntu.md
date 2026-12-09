# installing ubuntu

a simple installation guide for ubuntu 24.04 lts

## requirements

- 4gb of ram
- at least 25gb of storage
- an 8gb usb drive
- internet connection recommended

## 1 - download ubuntu

download the ubuntu desktop iso

[download ubuntu](https://ubuntu.com/download/desktop)

## 2 - create a bootable usb

use rufus on windows or disks on ubuntu to write the iso to your usb

**make sure to back up your usb because everything on it will be erased**

![rufus](https://ubuntu.com/desktop/docs/en/24.04/_images/rufus-iso-selected.png)

## 3 - boot from the usb

restart your computer and open the boot menu using the key for your device

select your usb drive and wait for ubuntu to load

## 4 - language

select your preferred language

![language](https://ubuntu.com/desktop/docs/en/24.04/_images/choose-your-language.jpeg)

## 5 - accessibility

change these settings if needed or continue

![accessibility](https://ubuntu.com/desktop/docs/en/24.04/_images/accessibility.jpeg)

## 6 - keyboard layout

select the layout that matches your keyboard

![keyboard](https://ubuntu.com/desktop/docs/en/24.04/_images/keyboard-layout.jpeg)

## 7 - internet connection

connect to your network or continue offline

![internet](https://ubuntu.com/desktop/docs/en/24.04/_images/internet-connection.jpeg)

## 8 - try or install ubuntu

select install ubuntu or try it first without changing your system

![install ubuntu](https://ubuntu.com/desktop/docs/en/24.04/_images/try-or-install-ubuntu.jpeg)

## 9 - installation type

select interactive installation

![installation type](https://ubuntu.com/desktop/docs/en/24.04/_images/type-of-installation.jpeg)

## 10 - applications

choose default for a basic setup or extended for more applications

![applications](https://ubuntu.com/desktop/docs/en/24.04/_images/applications.jpeg)

## 11 - drivers and media support

enable additional drivers and media formats if needed

![drivers](https://ubuntu.com/desktop/docs/en/24.04/_images/optimise-your-computer.jpeg)

## 12 - disk setup

- erase disk removes all data from the selected drive
- install alongside keeps your existing os when available
- manual installation is for custom partitioning

**back up your important files and double check the selected drive before continuing**

![disk setup](https://ubuntu.com/desktop/docs/en/24.04/_images/disk-setup.jpeg)

## 13 - create your account

choose your username computer name and password

![account](https://ubuntu.com/desktop/docs/en/24.04/_images/create-your-account.jpeg)

## 14 - timezone

select your timezone

![timezone](https://ubuntu.com/desktop/docs/en/24.04/_images/select-your-timezone.jpeg)

## 15 - start installing

review your settings and click install when ready

![summary](https://ubuntu.com/desktop/docs/en/24.04/_images/ready-to-install.jpeg)

## 16 - restart

restart your computer once the installation is finished and remove the usb when asked

![complete](https://ubuntu.com/desktop/docs/en/24.04/_images/installation-complete.jpeg)

## 17 - ubuntu desktop

log in to your new system

![desktop](https://ubuntu.com/desktop/docs/en/24.04/_images/ubuntu-24-04-desktop.jpeg)

## 18 - update your system

open the terminal and run

```bash
sudo apt update
sudo apt upgrade
```

## credits

screenshots from the [official ubuntu documentation](https://ubuntu.com/desktop/docs/en/24.04/tutorial/install-ubuntu-desktop/)

[back to installation guides](../installation.md)
