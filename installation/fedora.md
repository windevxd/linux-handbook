# installing fedora

a simple guide to installing fedora 44 workstation

## requirements

- a compatible 64 bit processor
- 4gb of ram recommended
- 40gb of available storage recommended
- an 8gb usb drive
- internet connection recommended

## 1 - download fedora

download fedora workstation or let fedora media writer download it for you

[download fedora](https://fedoraproject.org/workstation/download/)

![downloading fedora](https://cdn.fedoramagazine.org/wp-content/uploads/2016/10/media-writer-4-1024x831.jpg)

## 2 - create a bootable usb

open fedora media writer and select your usb drive

make sure you select the correct device before writing the image

**everything on the selected usb drive will be erased**

![fedora media writer](https://cdn.fedoramagazine.org/wp-content/uploads/2016/10/media-writer-5-1024x804.jpg)

## 3 - boot from the usb

restart your computer and open the boot menu

select your usb drive then choose the option to test the media and start fedora

![boot menu](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-grub-boot-menu.png)

## 4 - live desktop

you can try fedora without installing it

click install fedora linux when you are ready

![live desktop](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-live-welcome-dialog.png)

## 5 - language and keyboard

choose your preferred language and keyboard layout

![language and keyboard](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-language-english.png)

## 6 - installation method

choose the drive and installation method you want to use

only select use entire disk if you want to remove the existing operating system and all files on that drive

**back up your important files before continuing**

![installation method](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-installation-method.png)

## 7 - storage configuration

enable encryption if you want to protect your stored data

keep your encryption password somewhere safe if you enable it

![storage configuration](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-storage-encryption.png)

## 8 - review and install

check the selected drive and partition layout before starting the installation

![review installation](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-review-install.png)

## 9 - installation

wait for the installer to finish and keep your computer connected to power

![installation progress](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-install-progress.png)

## 10 - restart

exit to the live desktop and shut down your computer

remove the usb drive and turn your computer back on

![installation complete](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-anaconda-install-complete.png)

## 11 - initial setup

click start setup and configure your privacy preferences

create your user account and password to finish setting up fedora

![initial setup](https://computingforgeeks.com/wp-content/uploads/2026/05/wm-fedora-44-gnome-initial-setup-welcome.png)

## after installation

open the terminal and update your system

```bash
sudo dnf upgrade --refresh
```

you can install software using gnome software or the dnf package manager

```bash
sudo dnf install package-name
```

replace package-name with the name of the package you want to install

## useful resources

- [official fedora website](https://fedoraproject.org/)
- [fedora documentation](https://docs.fedoraproject.org/)
- [fedora community](https://discussion.fedoraproject.org/)
- [fedora magazine](https://fedoramagazine.org/)

## credits

installation screenshots by jos phat mutai from computingforgeeks

- [original fedora 44 installation guide](https://computingforgeeks.com/install-fedora-44-step-by-step-screenshots/)

media writer screenshots from fedora magazine

- [original media writer guide](https://fedoramagazine.org/make-fedora-usb-stick/)

the media writer screenshots show an older version of the application so the interface may look different

all screenshots belong to their respective owners

[back to installation guides](../installation.md)
