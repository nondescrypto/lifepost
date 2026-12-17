# Sharing Tech

Technology that people share and look after together: the open choice at every layer of your devices, and how to move out of Big Tech.

### Open options

For each layer of your stack, the popular choice and the open ones. Change one piece at a time, starting from the top.

*open* Open source*self-host* You can run it yourself*hosted* A service run by a company or group*closed* Closed source, but private by design*paid* Costs money, often with a free tier*web3* Runs on a blockchain or peer-to-peer network

#### Services

What runs on someone else’s computer. The popular choice, then the open ones.

###### Messaging

Chat, calls, mail and social: the hardest to move, because the people come too. Move a group at a time.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Chat | WhatsApp, iMessage, Messenger, Telegram | [Signal](https://signal.org/) *open* *hosted* [SimpleX Chat](https://simplex.chat/) *open* *self-host* [Delta Chat](https://delta.chat/) *open* | Signal encrypts everything end to end. SimpleX needs no phone number or user ID. Delta Chat works over ordinary email. Telegram’s chats are not end-to-end encrypted unless you start a secret chat |
| Group and team chat | Slack, Discord, Microsoft Teams | [Element](https://element.io/) (Matrix) *open* *self-host* *hosted* [Zulip](https://zulip.com/) *open* *self-host* *hosted* [Mattermost](https://mattermost.com/) *open* *self-host* [Rocket.Chat](https://www.rocket.chat/) *open* *self-host* | Matrix servers talk to each other, like email: join a room on any server from any other |
| Video calls | Zoom, Google Meet, Teams, FaceTime | [Jitsi Meet](https://meet.jit.si/) *open* *self-host* *hosted* [BigBlueButton](https://bigbluebutton.org/) *open* *self-host* [Signal calls](https://signal.org/) *open* *hosted* | Jitsi runs in the browser with no account; BigBlueButton is built for classes |
| Email | Gmail, Outlook, iCloud Mail, Yahoo | [Proton Mail](https://proton.me/mail) *open* *hosted* *paid* [Tuta](https://tuta.com/) *open* *hosted* *paid* [mailbox.org](https://mailbox.org/) *hosted* *paid* [Runbox](https://runbox.com/) *hosted* *paid* [EtherMail](https://ethermail.io/) *web3* *hosted* [Thunderbird](https://www.thunderbird.net/) (the app) *open* | Use your own domain name and you can change provider later without changing address. Runbox is a long-running Norwegian provider. EtherMail ties an inbox to a crypto wallet instead of a password |
| Email aliases | Hide My Email (Apple), your real address | [SimpleLogin](https://simplelogin.io/) *open* *self-host* *hosted* *paid* [addy.io](https://addy.io/) *open* *self-host* *hosted* *paid* | A different address for every shop and site; switch one off when it starts to spam |
| Social media | X, Facebook, Threads | [Mastodon](https://joinmastodon.org/) *open* *self-host* [Bluesky](https://bsky.app/) *open* *hosted* [Friendica](https://friendi.ca/) *open* *self-host* [Primal](https://primal.net/) *open* *hosted* | Mastodon is many servers run by different people, joined as one network. Primal is an app for Nostr, an open network where your identity is a key you hold, not an account a company can close |
| Photos and video sharing | Instagram, TikTok | [Pixelfed](https://pixelfed.org/) *open* *self-host* | Joins the same network as Mastodon |
| Forums | Reddit, Facebook groups | [Lemmy](https://join-lemmy.org/) *open* *self-host* [Discourse](https://www.discourse.org/) *open* *self-host* *hosted* | Discourse suits a community’s own forum |

###### Files

Where your documents, photos and notes live, and who else can read them.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Cloud storage | Google Drive, Dropbox, OneDrive, iCloud Drive | [Nextcloud](https://nextcloud.com/) *open* *self-host* *hosted* [Syncthing](https://syncthing.net/) *open* *self-host* [Seafile](https://www.seafile.com/) *open* *self-host* [Proton Drive](https://proton.me/drive) *open* *hosted* *paid* [Filen](https://filen.io/) *open* *hosted* *paid* [IPFS](https://ipfs.tech/) *open* *web3* *self-host* [Filecoin](https://filecoin.io/) *web3* *paid* | Syncthing keeps folders the same across your devices with no server in the middle. Filen encrypts files on your device before they leave it. IPFS shares files by their content across a peer-to-peer network; Filecoin pays providers to keep them stored, which suits archives more than everyday syncing |
| Sending files | WeTransfer, AirDrop, Nearby Share | [LocalSend](https://localsend.org/) *open* [Magic Wormhole](https://magic-wormhole.readthedocs.io/) *open* | LocalSend works across Windows, Mac, Linux, Android and iPhone on the same Wi-Fi |
| Photos | Google Photos, iCloud Photos, Amazon Photos | [Immich](https://immich.app/) *open* *self-host* [Ente](https://ente.io/) *open* *self-host* *hosted* *paid* [PhotoPrism](https://www.photoprism.app/) *open* *self-host* | Immich feels much like Google Photos, on your own machine |
| Backup | iCloud Backup, OneDrive backup, Backblaze | [Restic](https://restic.net/) *open* [BorgBackup](https://www.borgbackup.org/) *open* [Kopia](https://kopia.io/) *open* [Duplicati](https://duplicati.com/) *open* | Encrypted before it leaves your machine. Keep one copy at home and one somewhere else |
| Documents online | Google Docs, Microsoft 365, Dropbox Paper | [CryptPad](https://cryptpad.org/) *open* *self-host* *hosted* [Collabora Online](https://www.collaboraonline.com/) *open* *self-host* [OnlyOffice Docs](https://www.onlyoffice.com/docs) *open* *self-host* [Fileverse](https://fileverse.io/) *web3* *hosted* | Collabora and OnlyOffice also run inside Nextcloud. Fileverse encrypts documents and ties them to a wallet, with no company account |
| Notes | Notion, Evernote, OneNote, Apple Notes, Keep | [Joplin](https://joplinapp.org/) *open* *self-host* [Logseq](https://logseq.com/) *open* [AppFlowy](https://appflowy.io/) *open* *self-host* [Standard Notes](https://standardnotes.com/) *open* *hosted* *paid* [Obsidian](https://obsidian.md/) *closed* | AppFlowy is closest to Notion; Joplin and Logseq keep plain files you own. Obsidian is closed source, but keeps your notes as plain files on your own device |
| Calendar and contacts | Google Calendar, Outlook, iCloud | [Nextcloud](https://nextcloud.com/) *open* *self-host* *hosted* [Proton Calendar](https://proton.me/calendar), [Tuta](https://tuta.com/) *open* *hosted* *paid* [DAVx⁵](https://www.davx5.com/) *open* | DAVx⁵ syncs any standard calendar and contacts to Android |
| Forms and surveys | Google Forms, Typeform, SurveyMonkey | [CryptPad Form](https://cryptpad.fr/form/) *open* *self-host* *hosted* [LimeSurvey](https://www.limesurvey.org/) *open* *self-host* [Framaforms](https://framaforms.org/) *open* *hosted* | Framaforms is run by Framasoft, a French non-profit |

###### Privacy

The tools that keep the rest private.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| VPN | NordVPN, ExpressVPN, Surfshark | [Mullvad](https://mullvad.net/) *open* *hosted* *paid* [Proton VPN](https://protonvpn.com/) *open* *hosted* *paid* [IVPN](https://www.ivpn.net/) *open* *hosted* *paid* [WireGuard](https://www.wireguard.com/) *open* *self-host* [NymVPN](https://nym.com/) *open* *web3* *paid* | A VPN moves your trust from your internet provider to the VPN; it does not make you anonymous. Mullvad needs no email, and takes cash. NymVPN can also send traffic through a mixnet that hides its timing, not only its content |
| Anonymity | An ordinary browser | [Tor Browser](https://www.torproject.org/) *open* | Bounces your traffic through three volunteer relays, so no one point sees both who you are and where you go |
| Passwords | LastPass, 1Password, Dashlane, iCloud Keychain | [Bitwarden](https://bitwarden.com/) *open* *self-host* *hosted* *paid* [KeePassXC](https://keepassxc.org/) *open* [Proton Pass](https://proton.me/pass) *open* *hosted* *paid* [Vaultwarden](https://github.com/dani-garcia/vaultwarden) *open* *self-host* [Psono](https://psono.com/) *open* *self-host* *hosted* | KeePassXC keeps one encrypted file you can store anywhere; Vaultwarden is a small Bitwarden server of your own |
| Two-step codes | Google or Microsoft Authenticator, Authy | [Aegis](https://getaegis.app/) (Android) *open* [Ente Auth](https://ente.io/auth/) *open* [2FAS](https://2fas.com/) *open* | Back up the codes: losing the phone should not lock you out |
| Search | Google, Bing | [SearXNG](https://docs.searxng.org/) *open* *self-host* [DuckDuckGo](https://duckduckgo.com/) *closed* *hosted* [Brave Search](https://search.brave.com/) *closed* *hosted* [Kagi](https://kagi.com/) *closed* *hosted* *paid* | SearXNG gathers results from many engines without passing on who asked |
| Blocking ads and trackers | Nothing, or your internet provider | [uBlock Origin](https://ublockorigin.com/) *open* [Pi-hole](https://pi-hole.net/), [AdGuard Home](https://adguard.com/adguard-home/overview.html) *open* *self-host* | uBlock Origin in the browser; Pi-hole blocks for every device in the house |
| DNS | Your provider, Google (8.8.8.8) | [Quad9](https://quad9.net/) *hosted* [Pi-hole](https://pi-hole.net/), [AdGuard Home](https://adguard.com/adguard-home/overview.html) *open* *self-host* | Quad9 is a Swiss non-profit that blocks known malicious sites |

###### Media

Watch, listen and read without being watched.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Video | YouTube | [PeerTube](https://joinpeertube.org/) *open* *self-host* [NewPipe](https://newpipe.net/) (Android), [FreeTube](https://freetubeapp.io/) (computer) *open* [Invidious](https://invidious.io/) *open* *self-host* | NewPipe and FreeTube watch YouTube without an account, ads or tracking |
| Films and TV | Netflix, Prime Video, Disney+ | [Jellyfin](https://jellyfin.org/) *open* *self-host* [Kodi](https://kodi.tv/) *open* | For films and shows you own; a server at home streams them to every screen |
| Music | Spotify, Apple Music, YouTube Music | [Navidrome](https://www.navidrome.org/) *open* *self-host* [Jellyfin](https://jellyfin.org/) *open* *self-host* [Funkwhale](https://www.funkwhale.audio/) *open* *self-host* | Buy music outright, from Bandcamp or the artist, and play it from your own library |
| Podcasts | Spotify, Apple Podcasts | [AntennaPod](https://antennapod.org/) (Android) *open* [gPodder](https://gpodder.github.io/) (computer) *open* | Podcasts are open by nature: any app can follow any feed |
| News and feeds | Google News, social media feeds | [NetNewsWire](https://netnewswire.com/) (Apple) *open* [Feeder](https://github.com/spacecowboy/Feeder) (Android) *open* [FreshRSS](https://freshrss.org/), [Miniflux](https://miniflux.app/) *open* *self-host* | RSS: follow sites directly, in the order they publish, with no algorithm |
| Books and audiobooks | Kindle, Audible | [Kobo](https://www.kobo.com/) with [KOReader](https://koreader.rocks/) *open* [Calibre](https://calibre-ebook.com/) *open* [Audiobookshelf](https://www.audiobookshelf.org/) *open* *self-host* | Calibre keeps your library; buy books without DRM where you can, and borrow from your library |
| Maps | Google Maps, Apple Maps, Waze | [Organic Maps](https://organicmaps.app/), [CoMaps](https://www.comaps.app/) *open* [OsmAnd](https://osmand.net/) *open* | Built on OpenStreetMap, and they work offline |

###### Home, AI and the web

The house, the assistant, and your own place online.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Smart home | Google Home, Alexa, SmartThings | [Home Assistant](https://www.home-assistant.io/) *open* *self-host* | Runs at home and keeps working when the internet is down |
| Voice assistant | Alexa, Siri, Google Assistant | [Home Assistant Voice](https://www.home-assistant.io/voice-pe/) *open* *self-host* | Listens at home, answers at home |
| Cameras | Ring, Nest Cam | [Frigate](https://frigate.video/) *open* *self-host* | Records and detects on your own machine, with ordinary local cameras |
| AI chat | ChatGPT, Gemini, Copilot | [Ollama](https://ollama.com/), [Jan](https://jan.ai/), [llama.cpp](https://github.com/ggml-org/llama.cpp) *open* | Open-weight models run on your own computer. See [AI](ai.md) |
| Translation | Google Translate, DeepL | [Firefox Translations](https://support.mozilla.org/kb/website-translation) *open* [LibreTranslate](https://libretranslate.com/) *open* *self-host* | Firefox translates on your own machine; nothing is sent away |
| Websites | Squarespace, Wix | [WordPress](https://wordpress.org/) *open* *self-host* *hosted* [Ghost](https://ghost.org/) *open* *self-host* *hosted* *paid* [Hugo](https://gohugo.io/) *open* | Hugo builds a plain site that any cheap host can serve |
| Website visits | Google Analytics | [Plausible](https://plausible.io/), [Umami](https://umami.is/), [Matomo](https://matomo.org/) *open* *self-host* *hosted* | Counts visits without following people |
| Code hosting | GitHub | [Codeberg](https://codeberg.org/) *open* *hosted* [Forgejo](https://forgejo.org/), [GitLab](https://about.gitlab.com/) *open* *self-host* | Codeberg is run by a German non-profit, on Forgejo |
| Running it all yourself | Big Tech’s clouds | [YunoHost](https://yunohost.org/) *open* *self-host* | Installs Nextcloud, Immich, Jellyfin and the rest on a small computer at home. You become the administrator: updates, and two backups, one away from home. A natural job to share in a community |

#### Apps and browsers

What runs on your own machine. Most of these work on Windows, Mac and Linux alike, so you can switch apps before you switch systems.

###### Everyday

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Browser | Chrome, Edge, Safari | [Firefox](https://www.mozilla.org/firefox/) *open* [LibreWolf](https://librewolf.net/) *open* [Ungoogled Chromium](https://github.com/ungoogled-software/ungoogled-chromium) *open* [Zen Browser](https://zen-browser.app/) *open* [Tor Browser](https://www.torproject.org/) *open* | LibreWolf is Firefox with tracking and telemetry stripped out. Zen is built on Firefox, with a calmer, tab-centred design |
| Mail | Outlook, Apple Mail | [Thunderbird](https://www.thunderbird.net/) *open* [FairEmail](https://email.faircode.eu/) (Android) *open* | Thunderbird does mail, calendar and contacts together, and runs on Android |
| Media player | Windows Media Player, QuickTime | [VLC](https://www.videolan.org/vlc/) *open* [mpv](https://mpv.io/) *open* | VLC plays almost anything, on every system |
| PDFs | Adobe Acrobat | [Okular](https://okular.kde.org/) *open* [SumatraPDF](https://www.sumatrapdfreader.org/) (Windows) *open* [Stirling-PDF](https://www.stirlingpdf.com/) *open* *self-host* | Stirling-PDF merges, splits, signs and converts |
| Archives | WinRAR, WinZip | [7-Zip](https://www.7-zip.org/) *open* [PeaZip](https://peazip.github.io/) *open* |  |
| Keyboard (phone) | Gboard, SwiftKey | [HeliBoard](https://github.com/Helium314/HeliBoard) *open* | An open keyboard that never goes online |

###### Work

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Office | Microsoft Office, Apple iWork | [LibreOffice](https://www.libreoffice.org/) *open* [OnlyOffice](https://www.onlyoffice.com/) *open* | OnlyOffice looks most like Microsoft Office; both open its files |
| Code | Visual Studio Code | [VSCodium](https://vscodium.com/) *open* [Zed](https://zed.dev/) *open* [Neovim](https://neovim.io/), [Emacs](https://www.gnu.org/software/emacs/) *open* | VSCodium is VS Code built from its open code, without Microsoft’s telemetry |
| Diagrams and whiteboards | Visio, Lucidchart, Miro | [draw.io](https://www.drawio.com/) *open* [Excalidraw](https://excalidraw.com/) *open* *self-host* |  |
| Tasks and projects | Trello, Asana, Todoist | [Vikunja](https://vikunja.io/) *open* *self-host* [Wekan](https://wekan.github.io/) *open* *self-host* [Tasks.org](https://tasks.org/) (Android) *open* |  |
| Screen recording | Camtasia, Loom | [OBS Studio](https://obsproject.com/) *open* | Also how most live streams are made |
| Remote help | TeamViewer, AnyDesk | [RustDesk](https://rustdesk.com/) *open* *self-host* | Run your own relay server, so connections stay between you |
| Accounts | QuickBooks, Quicken | [GnuCash](https://www.gnucash.org/) *open* [KMyMoney](https://kmymoney.org/) *open* | Double-entry bookkeeping for a household or a small business |

###### Creative

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Photo editing | Photoshop | [GIMP](https://www.gimp.org/) *open* [Krita](https://krita.org/) *open* | Krita is made for painting and drawing |
| Raw photos | Lightroom | [darktable](https://www.darktable.org/) *open* [RawTherapee](https://rawtherapee.com/) *open* |  |
| Vector drawing | Illustrator | [Inkscape](https://inkscape.org/) *open* |  |
| Page layout | InDesign | [Scribus](https://www.scribus.net/) *open* |  |
| Interface design | Figma | [Penpot](https://penpot.app/) *open* *self-host* *hosted* | Runs in the browser, and on your own server |
| Video editing | Premiere, Final Cut, iMovie | [Kdenlive](https://kdenlive.org/) *open* [Shotcut](https://shotcut.org/) *open* [Blender](https://www.blender.org/) *open* |  |
| 3D and CAD | Maya, SketchUp, AutoCAD, Fusion 360 | [Blender](https://www.blender.org/) *open* [FreeCAD](https://www.freecad.org/) *open* | FreeCAD for parts and buildings; Blender for everything else in 3D |
| Audio | Logic, Pro Tools, GarageBand | [Audacity](https://www.audacityteam.org/) *open* [Ardour](https://ardour.org/) *open* [LMMS](https://lmms.io/) *open* | Audacity to record and edit; Ardour for a full studio |
| Sheet music | Sibelius, Finale | [MuseScore](https://musescore.org/) *open* |  |

#### Operating systems

The big step: the system everything else runs on.

##### Windows

###### From Windows

Leave it, or open it up from inside.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Leave | Windows 10 and 11 | [Linux Mint](https://linuxmint.com/) *open* [Zorin OS](https://zorin.com/os/) *open* | Both feel familiar to Windows users. Windows 10 support ended in October 2025; computers that cannot run 11 run Linux well |
| Try first | Installing over Windows | A live USB of any [Linux](https://www.kernel.org/linux.html) *open* | Runs from a stick without changing anything; or install alongside Windows |
| Everyday apps on Windows | Office, Chrome, Adobe Reader | [LibreOffice](https://www.libreoffice.org/), [Firefox](https://www.mozilla.org/firefox/), [SumatraPDF](https://www.sumatrapdfreader.org/) *open* | Switching apps first makes the move later easy |
| Text and code | Notepad | [Notepad++](https://notepad-plus-plus.org/) *open* |  |
| Screenshots | Snipping Tool | [ShareX](https://getsharex.com/) *open* [Flameshot](https://flameshot.org/) *open* |  |
| Power tools | Third-party utilities | [PowerToys](https://learn.microsoft.com/windows/powertoys/) *open* | Microsoft’s own open source tools: window layouts, a colour picker, quick search |
| Linux inside Windows |  | [WSL](https://learn.microsoft.com/windows/wsl/) *open* | Runs a real Linux alongside Windows: a gentle way to learn |

##### macOS

###### From macOS

Leave it, or open it up from inside.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Leave | macOS on Apple silicon | [Asahi Linux](https://asahilinux.org/) *open* | Runs on M1 and M2 Macs so far; newer chips are not yet supported |
| Leave | macOS on an Intel Mac | [Linux Mint](https://linuxmint.com/), [Fedora](https://fedoraproject.org/), [Ubuntu](https://ubuntu.com/) *open* | Older Intel Macs run most Linux well |
| Keep an old Mac current | An unsupported, ageing macOS | [OpenCore Legacy Patcher](https://dortania.github.io/OpenCore-Legacy-Patcher/) *open* | Installs newer macOS on Macs Apple has dropped |
| Installing apps | The App Store | [Homebrew](https://brew.sh/) *open* | Installs thousands of open tools with one line |
| Window snapping |  | [Rectangle](https://rectangleapp.com/) *open* |  |
| Clipboard history |  | [Maccy](https://maccy.app/) *open* |  |
| Switching windows | Cmd-Tab by app | [AltTab](https://alt-tab-macos.netlify.app/) *open* | Switch between windows, as on Windows |
| System monitor | Activity Monitor | [Stats](https://github.com/exelban/stats) *open* | Lives in the menu bar |
| Terminal | Terminal | [iTerm2](https://iterm2.com/) *open* |  |
| Virtual machines | Parallels | [UTM](https://mac.getutm.app/) *open* | Run Linux or Windows inside your Mac |

##### Linux

###### Choosing a Linux

The same Linux at heart, in many versions, called distributions. To start: run one from a USB stick, changing nothing; switch your apps first; back up; then install, alongside or instead. Forums are full of people glad to help.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Coming from Windows |  | [Linux Mint](https://linuxmint.com/) *open* [Zorin OS](https://zorin.com/os/) *open* | Familiar, calm, stable |
| A modern, clean desktop |  | [Fedora](https://fedoraproject.org/) *open* | New features, well tested |
| Wide support |  | [Ubuntu](https://ubuntu.com/) *open* | The best known; most guides assume it |
| Stability and servers |  | [Debian](https://www.debian.org/) *open* | Community-run since 1993 |
| Coming from a Mac |  | [elementary OS](https://elementary.io/) *open* | Simple and polished |
| Games |  | [Bazzite](https://bazzite.gg/) *open* [Pop!\_OS](https://system76.com/pop/) *open* | Valve’s Steam Deck runs Linux too |
| Old machines |  | [MX Linux](https://mxlinux.org/) *open* [Linux Lite](https://www.linuxliteos.com/) *open* | Light enough for a ten-year-old laptop |
| Privacy and security |  | [Tails](https://tails.net/) *open* [Qubes OS](https://www.qubes-os.org/) *open* | Tails runs from a USB stick and forgets everything; Qubes keeps each task in its own sealed box |
| Tinkering |  | [Arch](https://archlinux.org/), [EndeavourOS](https://endeavouros.com/) *open* [NixOS](https://nixos.org/) *open* | Build it your way |
| Installing apps | An app store | [Flathub](https://flathub.org/) *open* | One store of apps that runs on almost every distribution |

##### Android

###### From Android

Android’s core is open; the Google layer on top is not. Replace it, or loosen it.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| Replace the system | Android with Google | [GrapheneOS](https://grapheneos.org/) *open* | The most private and secure; runs on recent Google Pixels. See Phones |
|  |  | [LineageOS](https://lineageos.org/) *open* | Community Android for many more phones, less hardened |
|  |  | [/e/OS](https://e.foundation/e-os/) *open* [iodéOS](https://iode.tech/) *open* | Android without Google, sold ready on Fairphone and other phones |
| App stores | Google Play | [F-Droid](https://f-droid.org/) *open* [Accrescent](https://accrescent.app/) *open* | F-Droid carries only open source apps |
|  |  | [Obtainium](https://obtainium.imranr.dev/) *open* [Aurora Store](https://auroraoss.com/) *open* | Obtainium installs straight from developers; Aurora reaches Play apps without a Google account |
| Google services | Google Play Services | [microG](https://microg.org/) *open* | A small open stand-in, so apps that expect Google still work |
| Keyboard | Gboard | [HeliBoard](https://github.com/Helium314/HeliBoard) *open* |  |
| Launcher | The phone’s own | [Lawnchair](https://lawnchair.app/) *open* [Neo Launcher](https://github.com/NeoApplications/Neo-Launcher) *open* |  |

##### iOS

###### From iOS

The iPhone stays closed, but much of what runs on it can be open.

| Need | Popular | Open options | Note |
| --- | --- | --- | --- |
| The system | iOS | Cannot be replaced | Apple locks the iPhone to iOS. What you can change is the apps, and the phone you buy next |
| Messages | iMessage, WhatsApp | [Signal](https://signal.org/) *open* *hosted* [Element](https://element.io/) *open* *self-host* *hosted* |  |
| Mail, files, passwords | iCloud | [Proton Mail](https://proton.me/mail), Drive, Pass *open* *hosted* *paid* [Nextcloud](https://nextcloud.com/) *open* *self-host* *hosted* [Bitwarden](https://bitwarden.com/) *open* *self-host* *hosted* *paid* |  |
| Photos | iCloud Photos | [Ente](https://ente.io/) *open* *self-host* *hosted* *paid* [Immich](https://immich.app/) *open* *self-host* |  |
| Two-step codes | Authenticator apps | [Ente Auth](https://ente.io/auth/) *open* [2FAS](https://2fas.com/) *open* |  |
| Maps | Apple Maps | [Organic Maps](https://organicmaps.app/), [CoMaps](https://www.comaps.app/) *open* |  |
| Feeds and video | Apple News, YouTube | [NetNewsWire](https://netnewswire.com/) *open* [VLC](https://www.videolan.org/vlc/) *open* |  |
| Social | X, Instagram | [Ice Cubes](https://github.com/Dimillian/IceCubesApp) ([Mastodon](https://joinmastodon.org/)) *open* [Pixelfed](https://pixelfed.org/) *open* *self-host* |  |
| App stores | The App Store | [AltStore PAL](https://altstore.io/) *open* | Only in the EU, where the law opened the iPhone to other stores |
| Next phone | Another iPhone | A Pixel with [GrapheneOS](https://grapheneos.org/) *open* A [Fairphone](https://www.fairphone.com/) with [/e/OS](https://e.foundation/e-os/) *open* [Mudita Kompakt](https://mudita.com/products/phones/mudita-kompakt/) *closed* | Linux phones, with postmarketOS or Ubuntu Touch, suit tinkerers |

#### Firmware

The small programs inside devices, below the operating system. The least open layer today, and the hardest to change: check a guide for your exact model first.

| Device | Usual | Open options | Note |
| --- | --- | --- | --- |
| Computer start-up (BIOS, UEFI) | The maker’s closed firmware | [coreboot](https://www.coreboot.org/) *open* [Dasharo](https://www.dasharo.com/) *open* [Libreboot](https://libreboot.org/) *open* | Sold ready on computers from System76, Star Labs, NovaCustom and Purism; Libreboot is fully free, for older machines |
| Checking start-up |  | [Heads](https://osresearch.net/) *open* | Shows if anyone has tampered with the machine before it boots |
| Router | The maker’s firmware, rarely updated | [OpenWrt](https://openwrt.org/) *open* | Years more updates, and far more control; Turris and GL.iNet routers ship with it or a version of it |
| Smart plugs and sensors | Tuya and other cloud apps | [Tasmota](https://tasmota.github.io/docs/) *open* [ESPHome](https://esphome.io/) *open* | Many cheap devices can be flashed to work locally with Home Assistant |
| Keyboards | Fixed firmware | [QMK](https://qmk.fm/) *open* [ZMK](https://zmk.dev/) *open* | Remap any key, on many custom and some ready-made keyboards |
| Music players | iPod and older players | [Rockbox](https://www.rockbox.org/) *open* | New life for old players |
| Cameras | Canon firmware | [Magic Lantern](https://www.magiclantern.fm/) *open* | Runs alongside Canon’s own, adding features |
| Servers | Closed management chips (BMC) | [OpenBMC](https://www.openbmc.org/) *open* |  |

#### Hardware

Things you can open, repair and build on. New laws in the EU and several US states now require makers to sell parts and share repair information: fixing what you own is the hardware side of free software.

| Kind | Usual | Open or repairable | Note |
| --- | --- | --- | --- |
| Laptops | Sealed laptops with glued batteries | [Framework](https://frame.work/) | Built to open: every part sold, with guides. Its embedded controller firmware is open |
|  |  | [MNT Reform](https://mntre.com/) | Open hardware: schematics and case designs published for anyone to build |
|  |  | [System76](https://system76.com/), [Star Labs](https://starlabs.systems/), [NovaCustom](https://novacustom.com/), [Purism](https://puri.sm/) | Linux ready, and open start-up firmware on many models |
| Phones | Sealed phones | [Fairphone](https://www.fairphone.com/) [Bigme](https://www.bigme.vip/) [Mudita Kompakt](https://mudita.com/products/phones/mudita-kompakt/) | Fairphone is repairable with a screwdriver, with long software support. Bigme makes e-ink phones (the HiBreak) and tablets: easy on the eyes, slow to scroll, and far less pull on your attention; they run ordinary Android with Google. The Mudita Kompakt is an e-ink phone with its own system and no Google at all |
|  |  | [PinePhone](https://pine64.org/devices/pinephone/), [Librem 5](https://puri.sm/products/librem-5/) | Linux phones, for tinkerers |
| Small computers | A cloud server | [Raspberry Pi](https://www.raspberrypi.com/) [Orange Pi](http://www.orangepi.org/) | Not open hardware, but well documented: a home server for a few watts. Orange Pi boards cost less, with rougher software support |
|  |  | [BeagleBoard](https://www.beagleboard.org/) | Open hardware: designs published |
| Chips | Licensed x86 and Arm | [RISC-V boards](https://riscv.org/) | An open instruction set anyone can build processors on, without licence fees |
| Electronics |  | [Arduino](https://www.arduino.cc/), [ESP32 boards](https://www.espressif.com/en/products/socs/esp32) | Open boards that started the maker movement |
| 3D printers | Closed printers | [Prusa](https://www.prusa3d.com/), [Voron](https://vorondesign.com/) | Prusa has published its printer designs; Voron is a community design you build yourself |
| Routers |  | [Turris Omnia](https://www.turris.com/en/products/omnia/) | Open source software, from CZ.NIC, the Czech domain registry |
| Machines |  | [Open Source Ecology](https://www.opensourceecology.org/) | Open designs for farm and building machines. See [Tech for Networks](network-design.md) |

### Suggested stacks

Google, Microsoft and Apple each offer a whole stack, joined so that leaving one part pulls on the rest. You don’t need to go fully open source: here is one easy choice for each part, to start with. Some, like DuckDuckGo, are closed but private. Proton’s apps are open source, but its servers are its own. For every other choice, see Open Options.

#### How to move

**Export**Download a copy of everything first

**One at a time**Start with the browser and passwords, then mail, then files

**Overlap**Keep the old account a few months, forwarding mail

**Tell people**Share your new address and how to reach you

**Close**Delete what is left once nothing arrives

##### Google Takeout

*Google*

Every Google service in one download. [takeout.google.com](https://takeout.google.com)

##### Data and privacy

*Apple*

Ask for a copy of your data, or move photos straight to another service. [privacy.apple.com](https://privacy.apple.com)

##### Privacy dashboard

*Microsoft*

Download your data; OneDrive and Outlook export on their own. [account.microsoft.com/privacy](https://account.microsoft.com/privacy)

##### People, not apps

*The network*

A messenger is only as good as who is on it. The hardest move is often your family group chat.

##### Some gaps remain

*Not everything*

Find My, the depth of Excel, banking apps and work tools chosen by an employer have no full match.

##### Hosted is trust

*Proton, Tuta, Signal*

Open apps on someone else’s server still mean trusting them. Encryption limits what they can see.

##### Pay for it

*What keeps it alive*

“Free” services are paid for with your attention. Paying or giving to open projects is how they last.

### Google

#### The Google stack

Search, mail, files, maps and the phone itself. The most to move, and the most to gain.

| Their stack | Suggested | Note |
| --- | --- | --- |
| Search | [DuckDuckGo](https://duckduckgo.com/) *closed* *hosted* | Closed, but keeps no search history or profile of you. The easiest first step |
| Chrome | [Firefox](https://www.mozilla.org/firefox/) *open* | Bring your bookmarks and passwords across in one step |
| Gmail | [Proton Mail](https://proton.me/mail) *open* *hosted* *paid* | Free to start. Proton’s apps are open source and audited; its servers are its own, so you trust Proton with those |
| Calendar, Contacts | [Proton Calendar](https://proton.me/calendar) *open* *hosted* *paid* | Comes with the same Proton account |
| Drive | [Proton Drive](https://proton.me/drive) *open* *hosted* *paid* | Encrypted before it leaves your device |
| Docs, Sheets, Slides | [Proton Docs](https://proton.me/drive/docs) *open* *hosted* *paid* | Write and share together, inside Proton Drive |
| Forms | [CryptPad Form](https://cryptpad.fr/form/) *open* *self-host* *hosted* | No account needed |
| Photos | [Ente](https://ente.io/) *open* *self-host* *hosted* *paid* | Backs up your phone’s photos like Google Photos, encrypted |
| Keep | [Standard Notes](https://standardnotes.com/) *open* *hosted* *paid* | Simple, encrypted notes on every device |
| Maps | [Organic Maps](https://organicmaps.app/) *open* | Works offline, built on OpenStreetMap |
| YouTube | [NewPipe](https://newpipe.net/) *open* | YouTube without an account or tracking, on Android; FreeTube on a computer |
| Meet | [Jitsi Meet](https://meet.jit.si/) *open* *self-host* *hosted* | Send a link; no one needs to sign up |
| Translate | [Firefox Translations](https://support.mozilla.org/kb/website-translation) *open* | Translates on your own machine; nothing is sent away |
| Gemini, Assistant | [Duck.ai](https://duck.ai/) *closed* *hosted* | Private chat with well-known AI models, no account. To run one yourself, see [AI](ai.md) |
| Android | [GrapheneOS](https://grapheneos.org/) *open* | The most private Android, on a Pixel, with the apps you know. Or keep your phone for now: see Phones |
| Play Store | [F-Droid](https://f-droid.org/) *open* | Open apps, with no Google account |
| Authenticator | [Ente Auth](https://ente.io/auth/) *open* | Backs up your codes, so losing the phone does not lock you out |
| Nest, Google Home | [Home Assistant](https://www.home-assistant.io/) *open* *self-host* | A bigger project: runs at home, and works when the internet is down |

### Microsoft

#### The Microsoft stack

The desktop and the office. The work tools are the hard part, since others send you their files.

| Their stack | Suggested | Note |
| --- | --- | --- |
| Windows | [Linux Mint](https://linuxmint.com/) *open* | Looks and feels like Windows. Or stay on Windows and change the apps first |
| Office, Microsoft 365 | [LibreOffice](https://www.libreoffice.org/) *open* | Opens and saves Word, Excel and PowerPoint files; complex macros may not carry over |
| Outlook | [Thunderbird](https://www.thunderbird.net/) *open* | Mail, calendar and contacts together, for any mail account |
| OneDrive | [Proton Drive](https://proton.me/drive) *open* *hosted* *paid* | Encrypted before it leaves your device |
| Teams, Skype | [Signal](https://signal.org/) *open* *hosted* | For friends and family. For a work team, see Messaging |
| OneNote | [Joplin](https://joplinapp.org/) *open* *self-host* | Notebooks and pages, kept as files you own |
| To Do | [Tasks.org](https://tasks.org/) *open* | On Android |
| Edge | [Firefox](https://www.mozilla.org/firefox/) *open* |  |
| Bing | [DuckDuckGo](https://duckduckgo.com/) *closed* *hosted* |  |
| Copilot | [Duck.ai](https://duck.ai/) *closed* *hosted* | Private chat with well-known AI models, no account |
| Visio | [draw.io](https://www.drawio.com/) *open* | In the browser or as an app |
| Paint, Photos | [Pinta](https://www.pinta-project.com/) *open* | Simple, like Paint |
| Clipchamp | [Shotcut](https://shotcut.org/) *open* |  |
| Media Player | [VLC](https://www.videolan.org/vlc/) *open* | Plays almost anything |
| Authenticator | [Ente Auth](https://ente.io/auth/) *open* |  |
| Xbox, Windows gaming | [Steam](https://store.steampowered.com/) *closed* | Closed, but runs most Windows games on Linux |

### Apple

#### The Apple stack

Private by Apple’s own standard, but closed, and built to keep you inside. The hardware is the biggest step.

| Their stack | Suggested | Note |
| --- | --- | --- |
| macOS | [Linux Mint](https://linuxmint.com/) *open* | For an older Intel Mac. On a newer Mac, keep macOS and change the apps first |
| iPhone, iOS | — | No open system runs on the iPhone. Keep it and change its apps first; when it is time for a new phone, see Android in the Google stack |
| iCloud Drive | [Proton Drive](https://proton.me/drive) *open* *hosted* *paid* |  |
| iCloud Photos | [Ente](https://ente.io/) *open* *self-host* *hosted* *paid* | Has an iPhone app that backs up as you go |
| iCloud Mail | [Proton Mail](https://proton.me/mail) *open* *hosted* *paid* | Free to start |
| iMessage, FaceTime | [Signal](https://signal.org/) *open* *hosted* | Messages, voice and video, end-to-end encrypted; only as useful as the people who join you |
| Safari | [Firefox](https://www.mozilla.org/firefox/) *open* |  |
| Passwords, Keychain | [Bitwarden](https://bitwarden.com/) *open* *hosted* *self-host* *paid* | Free, on every device and browser |
| Maps | [Organic Maps](https://organicmaps.app/) *open* |  |
| Pages, Numbers, Keynote | [LibreOffice](https://www.libreoffice.org/) *open* |  |
| Notes | [Standard Notes](https://standardnotes.com/) *open* *hosted* *paid* |  |
| AirDrop | [LocalSend](https://localsend.org/) *open* | Sends files between any devices on the same network |
| iMovie, Final Cut | [Shotcut](https://shotcut.org/) *open* |  |
| GarageBand, Logic | [LMMS](https://lmms.io/) *open* |  |
| Find My | — | No open match yet. Keep it until you change phones |

#### Popular apps

The apps most people use every day, whoever makes them, and one easy choice for each.

| Their stack | Suggested | Note |
| --- | --- | --- |
| WhatsApp, Messenger, Telegram | [Signal](https://signal.org/) *open* *hosted* | Messages, voice and video, end-to-end encrypted |
| Facebook, X, Threads | [Mastodon](https://joinmastodon.org/) *open* *self-host* | Join a server run by people you trust; it talks to all the others |
| Instagram | [Pixelfed](https://pixelfed.org/) *open* *self-host* | Photos, on the same network as Mastodon |
| TikTok, YouTube channels | [PeerTube](https://joinpeertube.org/) *open* *self-host* | Video shared across many independent servers |
| Reddit | [Lemmy](https://join-lemmy.org/) *open* *self-host* | Communities across many servers |
| Discord, Slack | [Element](https://element.io/) *open* *self-host* *hosted* | Chat rooms and teams on Matrix |
| Zoom | [Jitsi Meet](https://meet.jit.si/) *open* *self-host* *hosted* | Send a link; no one needs to sign up |
| Dropbox | [Proton Drive](https://proton.me/drive) *open* *hosted* *paid* | Encrypted before it leaves your device |
| Notion, Evernote | [AppFlowy](https://appflowy.io/) *open* *self-host* | The closest to Notion |
| LastPass, 1Password | [Bitwarden](https://bitwarden.com/) *open* *hosted* *self-host* *paid* | Free, on every device and browser |
| NordVPN, ExpressVPN | [Proton VPN](https://protonvpn.com/) *open* *hosted* *paid* | Has a free tier with no data limit |
| Spotify podcasts, Apple Podcasts | [AntennaPod](https://antennapod.org/) *open* | On Android; any podcast, no account |
| Kindle | [Kobo](https://www.kobo.com/) *closed* | Amazon. Reads books from any shop; buy without DRM where you can |
| Alexa | [Home Assistant Voice](https://www.home-assistant.io/voice-pe/) *open* *self-host* | Amazon. Listens at home, answers at home |
| Netflix, Prime Video | [Jellyfin](https://jellyfin.org/) *open* *self-host* | For films you own |

#### FOSS enjoyer

For going all the way: the most open and private choice for each part. All open source, many run on your own machine, and each asks you to trust a company as little as possible. More work to set up, and some need a spare computer.

| Part | Most open | Note |
| --- | --- | --- |
| Phone system | [GrapheneOS](https://grapheneos.org/) *open* | Hardened Android on a Pixel, with no Google services unless you add them in a sandbox |
| App store | [F-Droid](https://f-droid.org/) *open* | Only open-source apps, built from their source |
| Computer system | [Debian](https://www.debian.org/) *open* | Free software by default, run by a community, not a company |
| Most private computer | [Qubes OS](https://www.qubes-os.org/) *open* | Keeps each task in its own sealed virtual machine |
| Anonymity | [Tails](https://tails.net/) *open* | Runs from a USB stick, sends everything through Tor, and forgets it all when shut down |
| Firmware | [Libreboot](https://libreboot.org/) *open* | Replaces the closed startup code on supported laptops |
| Laptop | [MNT Reform](https://mntre.com/) *open* | Open hardware, down to the circuit boards |
| Router | [OpenWrt](https://openwrt.org/) *open* | An open system for the box that runs your home network |
| Browser | [LibreWolf](https://librewolf.net/) *open* | Firefox with tracking and telemetry stripped out |
| Anonymous browsing | [Tor Browser](https://www.torproject.org/) *open* |  |
| Search | [SearXNG](https://docs.searxng.org/) *open* *self-host* | Run your own, and it searches many engines without sending them who you are |
| Email | [Tuta](https://tuta.com/) *open* *hosted* | Encrypts subject lines, contacts and calendars too |
| Email aliases | [addy.io](https://addy.io/) *open* *self-host* *hosted* | A new address for every site |
| Chat | [SimpleX Chat](https://simplex.chat/) *open* *self-host* | No phone number, no user ID: nothing that ties messages to you |
| Group chat | [Element](https://element.io/) *open* *self-host* | On your own Matrix server |
| Video calls | [Jitsi Meet](https://meet.jit.si/) *open* *self-host* | On your own server |
| Social media | [Mastodon](https://joinmastodon.org/) *open* *self-host* | On your own server, or one your community runs |
| File sync | [Syncthing](https://syncthing.net/) *open* *self-host* | Between your own devices, with no server at all |
| Cloud | [Nextcloud](https://nextcloud.com/) *open* *self-host* | Files, calendar and contacts on your own machine |
| Easy self-hosting | [YunoHost](https://yunohost.org/) *open* *self-host* | Installs Nextcloud and the rest on a home server in a few clicks |
| Documents | [CryptPad](https://cryptpad.org/) *open* *self-host* | End-to-end encrypted, so even the server cannot read them |
| Office | [LibreOffice](https://www.libreoffice.org/) *open* |  |
| Notes | [Joplin](https://joplinapp.org/) *open* *self-host* | Plain files, with encrypted sync to a server of your choice |
| Photos | [Immich](https://immich.app/) *open* *self-host* | On your own server |
| Passwords | [KeePassXC](https://keepassxc.org/) *open* | One encrypted file; no service at all |
| Two-factor codes | [Aegis](https://getaegis.app/) *open* | On Android, encrypted, with backups |
| VPN | [Mullvad](https://mullvad.net/) *open* *hosted* *paid* | No email needed, and takes cash |
| Ad and tracker blocking | [Pi-hole](https://pi-hole.net/) *open* *self-host* | For every device in the house |
| Maps | [CoMaps](https://www.comaps.app/) *open* | Offline maps from OpenStreetMap, run by its community |
| Video | [NewPipe](https://newpipe.net/) *open* | YouTube with no account and no tracking |
| Media | [Jellyfin](https://jellyfin.org/) *open* *self-host* |  |
| AI | [Ollama](https://ollama.com/) *open* | Open models run on your own computer; nothing leaves it |
| Smart home | [Home Assistant](https://www.home-assistant.io/) *open* *self-host* | Runs at home, works offline |
| Backup | [Restic](https://restic.net/) *open* | Encrypted backups, anywhere |
| Disk encryption | [LUKS](https://gitlab.com/cryptsetup/cryptsetup) *open* | The whole disk, set at install |
| Code | [Forgejo](https://forgejo.org/) *open* *self-host* | Your own code host |
| Keyboard | [HeliBoard](https://github.com/Helium314/HeliBoard) *open* | Never goes online |

### Sources

#### Linux

- [Linux Mint](https://linuxmint.com/)
  A good first distribution.
- [DistroWatch](https://distrowatch.com/)
  Every distribution, compared.

#### Phones

- [GrapheneOS features](https://grapheneos.org/features)
  The full list.
- [LineageOS](https://lineageos.org/)
  Community Android.
- [F-Droid](https://f-droid.org/)
  Open source apps.

#### Open options

- [Privacy Guides](https://www.privacyguides.org/)
  A non-profit’s tested recommendations, kept up to date.
- [European Alternatives](https://european-alternatives.eu/)
  Services based in Europe, by category.
- [AlternativeTo](https://alternativeto.net/)
  Alternatives to any app, filterable by open source.
- [switching.software](https://switching.software/)
  Ethical, easy-to-use alternatives, by product.

#### Self-Hosting

- [Nextcloud](https://nextcloud.com/)
  Self-hosted cloud.
- [YunoHost](https://yunohost.org/)
  Self-hosting made simpler.

#### Open Hardware

- [RISC-V International](https://riscv.org/)
  The open instruction set.
- [iFixit](https://www.ifixit.com/)
  Repair guides, and right to repair news.
- [Right to repair](https://en.wikipedia.org/wiki/Right_to_repair)
  Laws and movement.
