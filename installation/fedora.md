# installing fedora

a simple guide to installing fedora workstation

## requirements

- 4gb of ram recommended
- 40gb of available storage recommended
- an 8gb usb drive
- a compatible 64 bit processor

## 1 - download fedora

download fedora workstation from the official website

[download fedora](https://fedoraproject.org/workstation/download/)

fedora workstation comes with the gnome desktop by default

## 2 - create a bootable usb

download fedora media writer from the official website

open it and select fedora workstation then select your usb drive and start writing

**everything on the selected usb drive will be erased**

## 3 - boot from the usb

restart your computer and open the boot menu

select your usb drive and start fedora

## 4 - live desktop

you can try fedora without installing it

open the installer when you are ready

## 5 - language

select your preferred language and check your keyboard layout

## 6 - installation destination

select the drive where you want to install fedora

make sure you select the correct drive

## 7 - installation method

choose how you want to install fedora

- use entire disk for a fresh installation
- share disk with another operating system for dual boot
- assign mount points for custom partitioning

**using the entire disk will remove all existing data from it**

## 8 - storage configuration

configure your storage and enable disk encryption if needed

fedora workstation uses btrfs by default

## 9 - review and install

review your installation settings and make sure everything is correct before continuing

![review installation](https://fedoracom.wpenginepowered.com/wp-content/uploads/2025/08/Screen-Shot-2025-08-01-at-11.23.10-1-1024x635.png)

## 10 - installation

wait for fedora to finish installing

![installation progress](https://fedoracom.wpenginepowered.com/wp-content/uploads/2025/08/Screen-Shot-2025-08-01-at-11.26.06-2-1024x635.png)

## 11 - restart

close the installer once the installation is finished

restart your computer and remove the usb drive

## 12 - initial setup

complete the gnome initial setup

configure your privacy settings and create your user account when prompted

## 13 - update your system

open the terminal and run

```bash
sudo dnf upgrade --refresh
```

unlike ubuntu and linux mint fedora uses dnf instead of apt

## 14 - installing software

you can install applications using gnome software or the terminal

```bash
sudo dnf install package-name
```

replace package-name with the application you want to install

## useful resources

- [official website](https://fedoraproject.org/)
- [fedora documentation](https://docs.fedoraproject.org/)
- [fedora community](https://discussion.fedoraproject.org/)
- [fedora magazine](https://fedoramagazine.org/)

## credits

screenshots from the [official fedora community blog](https://communityblog.fedoraproject.org/anaconda-webui-progress-update-and-roadmap/)

the screenshots show the fedora 43 cinnamon prerelease installer which uses the same web based installation interface

[back to installation guides](../installation.md)
