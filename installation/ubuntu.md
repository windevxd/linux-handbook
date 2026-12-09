# installing ubuntu

this guide covers the installation of ubuntu 24.04 lts

## requirements

- 4gb of ram or more recommended
- at least 25gb of storage
- a usb drive with at least 8gb of storage
- an internet connection is recommended

## 1 - download ubuntu

download the ubuntu desktop iso from the official website

[download ubuntu](https://ubuntu.com/download/desktop)

## 2 - create a bootable usb

use rufus on windows or balenaetcher on linux and macos

select the downloaded iso and your usb drive then start writing the image

**warning: this will erase everything on the usb drive**

![bootable usb](../images/ubuntu/usb.png)

## 3 - boot from the usb

restart your computer and open the boot menu

the boot menu key depends on your computer manufacturer

select your usb drive

![boot menu](../images/ubuntu/boot.png)

## 4 - select your language

choose your preferred language and continue

![language selection](../images/ubuntu/language.png)

## 5 - accessibility settings

change any accessibility settings you need or continue

![accessibility](../images/ubuntu/accessibility.png)

## 6 - keyboard layout

select the keyboard layout that matches your keyboard

![keyboard layout](../images/ubuntu/keyboard.png)

## 7 - internet connection

connect to your network or continue without internet

![internet connection](../images/ubuntu/network.png)

## 8 - try or install ubuntu

select install ubuntu to continue

you can also try ubuntu without installing it

![installation](../images/ubuntu/install.png)

## 9 - installation type

select interactive installation

![installation type](../images/ubuntu/type.png)

## 10 - applications

choose default selection for a basic installation or extended selection for additional applications

![applications](../images/ubuntu/apps.png)

## 11 - third party software

enable additional drivers and media support if needed

![third party software](../images/ubuntu/drivers.png)

## 12 - disk setup

choose how you want ubuntu to be installed

- erase disk replaces everything on the selected drive
- install alongside keeps your existing operating system when available
- manual installation lets you manage partitions yourself

**back up your files before continuing and make sure you select the correct drive**

![disk setup](../images/ubuntu/disk.png)

## 13 - create your account

enter your name username computer name and password

![account setup](../images/ubuntu/account.png)

## 14 - timezone

select your timezone

![timezone](../images/ubuntu/timezone.png)

## 15 - start the installation

review your settings before clicking install

![installation summary](../images/ubuntu/summary.png)

## 16 - restart

wait until the installation finishes

restart your computer and remove the usb drive when prompted

![installation complete](../images/ubuntu/complete.png)

## 17 - welcome to ubuntu

log in using the account you created

![ubuntu desktop](../images/ubuntu/desktop.png)

## 18 - update your system

open the terminal and run

```bash
sudo apt update
sudo apt upgrade
```

## references

- [official ubuntu installation documentation](https://ubuntu.com/desktop/docs/en/24.04/tutorial/install-ubuntu-desktop/)
