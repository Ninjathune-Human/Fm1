# Bilan des mises à jour (1er décembre 2026)

Comparaison, pour chaque dépôt GitHub du catalogue, du commit épinglé (`commit_source`) avec la tête de la branche par défaut,
et de la version du catalogue avec la dernière version publiée (tag). Relevé au 1er décembre 2026, par `git ls-remote` et un clone
superficiel (300 commits) : « >300 » veut dire que le commit épinglé est plus loin que cela.

Résultat : sur 145 dépôts, **27 sont à jour** (le commit épinglé est la tête), **117 ont avancé** et 1 ne répond plus (KETCH).

## Les natifs : recompilés depuis leur commit épinglé

Un natif ne se met à jour que si on change son commit dans `tools/natif.json` et dans le catalogue, puis qu'on relance le site.
Ceux dont une version plus récente est publiée (56), du plus en retard au moins en retard :

| Firmware | Dans le catalogue | Dernière version publiée | Commits en avance | Dernier commit |
|---|---|---|---|---|
| Tessera | 3.5.2 | v3.7.6 | 1172 | 2026-12-01 |
| Frodhes | 0.9.11 | v0.9.16 | 379 | 2026-11-29 |
| LOOM-8 | 0.15.1 | v0.20.3 | 297 | 2026-11-30 |
| PERF-1 | 0.17.0 | v1.1.0 | 202 | 2026-11-25 |
| Caravel | 0.12.0 | v1.2.2 | 150 | 2026-11-28 |
| Argo | 1.6.1_and_sequences | v1.8.6 | 97 | 2026-11-27 |
| Arctic Scream | 2.0 | v2.2.0 | 77 | 2026-11-30 |
| Rainbow Mode | 1.1.5-rb | rainbow-5 | 75 | 2026-11-30 |
| MOPE-1 | 0.1.0 | v0.5.0 | 70 | 2026-11-08 |
| ChoralRoot | 0.41 | v0.46-smk37 | 67 | 2026-11-28 |
| Niagara Drift | 0.3 | v0.3.1 | 62 | 2026-11-18 |
| Elixir | 1.3.1 | v1.5.4 | 60 | 2026-11-24 |
| FMEL-1 | 1.0 | v1.3 | 57 | 2026-11-10 |
| GR!MM | 2.0.2 | v3.0 | 55 | 2026-11-30 |
| MONO2K | 1.9.1 | v1.13 | 53 | 2026-11-20 |
| FMini-1 | 2.5.12 | v2.6.0 | 53 | 2026-11-19 |
| Felucca | 1.7.0 | v1.8.4 | 39 | 2026-11-27 |
| Ravel | 1.41.2 | v1.48.0 | 25 | 2026-11-28 |
| Mutable Dreams | 2.1 | v2.4 | 24 | 2026-11-23 |
| Skiff | 2.6 | v2.7.2 | 24 | 2026-11-25 |
| DUELL | 1.2 | v1.5.1 | 22 | 2026-11-30 |
| X0X | 1.2.2 | v1.3.1 | 18 | 2026-11-29 |
| ESTAMPIE | 0.3.8 | v1.6.1 | 15 | 2026-11-30 |
| DUB-1 | 1.4.3 | v1.5.0 | 14 | 2026-11-24 |
| CTL-1 | 1.0.3 | v1.1.1 | 13 | 2026-11-29 |
| OberVave | 3.5.2 | v3.5.5 | 10 | 2026-11-27 |
| Scintilla | 0.3.2 | v0.3.3 | 10 | 2026-11-25 |
| zp12 | 2.5 | v3.0 | 10 | 2026-11-27 |
| FoMni | 0.4.1 | v0.5.1 | 8 | 2026-11-29 |
| MIDIMON | 0.4 | v0.5 | 8 | 2026-11-08 |
| Del Rio | 1.0 | v1.0.1 | 7 | 2026-11-20 |
| ECHOFIELD | 0.2.11 | v0.2.15 | 7 | 2026-11-17 |
| FM-1 Chimera Vocal | 0.8.0 | v1.1.1 | 7 | 2026-11-27 |
| NACHTFAHRT | 1.0.0 | v1.0.2 | 6 | 2026-11-15 |
| Ruido | 0.7.1 | v0.8.0 | 6 | 2026-11-25 |
| Smileyface | 1.1.5 | v1.3.0-tutorialtime | 6 | 2026-11-14 |
| AMB-1 | 1.3.2 | v1.3.3 | 5 | 2026-11-29 |
| Bytemania | 1.3.1 | v1.3.3 | 4 | 2026-11-23 |
| Dinghy | 0.5 | v0.6.1 | 4 | 2026-11-26 |
| Hortator | 1.0.1 | frozen-base-7 | 4 | 2026-11-05 |
| MONK-1 | 0.10 | v0.10.1 | 4 | 2026-11-29 |
| OPN-1 | 2.0.0 | v2.0.1 | 4 | 2026-11-13 |
| Shine On | 3.5 | v3.5.2 | 4 | 2026-11-27 |
| DARK-1 | 1.0.6 | v1.0.7 | 4 | 2026-11-13 |
| AURORA | 0.8.0 | v0.9.1 | 4 | 2026-11-09 |
| FRASIL | 3.3 | v3.4.1 | 3 | 2026-11-24 |
| Polly | 0.6.4 | v0.6.5 | 3 | 2026-11-29 |
| SLOOP 3 | 3.4.0 | v3.4.4-beta | 3 | 2026-11-26 |
| Golana DZ Edition | 0.1.0-beta | v0.2.2-beta1 | 2 | 2026-10-18 |
| MIN-1 | 0.2.1 | v0.2.2 | 2 | 2026-11-05 |
| EVILGENIUS | 0.1.3 | v0.1.4 | 2 | 2026-11-16 |
| Chipbox | 1.6.1-bluetoothbanter | v1.7.0-signatureshowcase | 1 | 2026-11-14 |
| FuMi-1 | 1.1.0 | fumi-1.1.1 | 1 | 2026-11-18 |
| Golana | 1.3 | v1.5.1 | 1 | 2026-10-26 |
| Melodee | 1.6.1 | v2.0.0-beta.1 | 1 | 2026-11-28 |
| SPAMPY | 1.0 | v1.2-r080 | 1 | 2026-11-15 |

Version publiée non comparable au catalogue (nom de tag différent, ou plus ancien que le catalogue : à vérifier à la main) : FM-106, 386DX, Berlinan, Carnac OS, Flyfish, GHOULBOX, HERA, J6, Makohai, Loom FM-1, MAKU, MNM-1, HYP-1, NOIZ DEMONS, PIGEON, JIANT FM, TastyWaves, Unholy Union, Tuna, WaveLoop FM-1, X0X-RMX, GRAINE, Dungeon Tracker, Golf, Speak37, PATCHWERK.

Priorité suggérée : ceux dont l'écart est grand et récent (Tessera, Jiant, Frodhes, LOOM, PERF-1, Caravel, FELUCCA 8, Arctic Scream, GRIMM, Ravel, Elixir, Mono2k) ; les écarts d'une ou deux versions de correction (AMB-1, Polly, Monk, Scintilla, Opn1) sont peu urgents.

## Les émulés : paquet `.fwsc` du Hub

| Firmware | Dans le catalogue | Dernière version publiée | Commits en avance | Dernier commit |
|---|---|---|---|---|
| No Man Sky FM | 0.5 | v0.9 | >300 | 2026-11-02 |
| Matryoshka | 1.4.2 | v1.32.0 | >300 | 2026-11-30 |
| SIDOU | 0.5.0 | v2.0.1 | 710 | 2026-11-28 |
| AISLING | 1.2 | v1.7 | 272 | 2026-11-30 |
| fm1-dock | 0.8 | v1.0.1 | 187 | 2026-11-29 |
| FIZZ | 0.12.0-beta.14 | v0.13.0 | 178 | 2026-11-15 |
| ARTIHIVE | 2.0.3 | artihive-2.0.7 | 119 | 2026-11-29 |
| KARMA | 3.0.5 | v3.1.6 | 58 | 2026-11-22 |
| Penumbra | 1.3 | v1.14 | 38 | 2026-11-30 |
| K-WASUB | 1.1.02 | v1.2.8b | 21 | 2026-11-27 |
| KAWA | 0.5 | v0.9 | 20 | 2026-11-09 |
| BEETLE | 1.7.14 | V1.90.0 | 19 | 2026-11-26 |
| FM-1 SID | 0.3 | v0.4 | 15 | 2026-11-30 |
| sloopDX | 4.0 | v4.0.2 | 14 | 2026-11-27 |
| FOMAJAM | 0.1.10 | v0.1.12 | 10 | 2026-11-09 |
| PT/FM | 0.26 | v1.0 | 10 | 2026-11-23 |
| Clipper | 1.1-experimental | v1.3.1 | 7 | 2026-11-03 |
| FM1-GM | 1.1.0 | v1.2.0 | 7 | 2026-11-08 |
| Demake | 0.4.24 | v0.4.25 | 7 | 2026-11-17 |
| FM1 Quest | 38 | quest-43 | 5 | 2026-11-02 |
| SID-1 | 1.0.0 | v1.0.1 | 2 | 2026-11-13 |

Les émulés tournent sur le cœur fm1-emu et leur paquet vient du FM-1 Firmware Hub (catalogue du 27 octobre) : les remettre à jour veut dire
régénérer `firmwares/catalogue.json` depuis le Hub, puis revérifier chaque paquet (SHA-256, démarrage dans la page).

## Le cœur d'émulation fm1-emu

Épinglé au commit `60645a5` ; la tête du dépôt (30 novembre) est **218 commits plus loin** (332 fichiers modifiés, dont le cœur, le worklet web et un catalogue rafraîchi chaque jour depuis le Hub, 353 firmwares). **Repris le 1er décembre au commit `12d6b57`** (essai sur une branche d'essai : les 44 tests des émulés passent comme avant). À reprendre, c'était la mise à jour qui touchait le plus de firmwares d'un coup (tous les émulés), et la plus risquée (il faut rejouer toute la suite de tests).

## Autres constats

- **KETCH** (risseraka/fm1-tracker-ketch) : le dépôt ne répond plus (supprimé, renommé ou privé). Le paquet épinglé reste, mais sa source n'est plus vérifiable.
- **Le catalogue du Hub** (`thefirmwarehub.com/catalog.json`, épinglé au 27 octobre) compte maintenant davantage de firmwares ; je n'ai pas pu le relire depuis cet environnement (accès web refusé), donc la liste de nouveautés à ajouter reste à établir.
- **Orrery** vient d'être ajouté au commit `12d01d9` (v17), à jour.

## Mise à jour des natifs (1er décembre 2026)

47 natifs ont été portés sur le commit de leur dernière version publiée (essai sur une branche : compilation de tous les natifs puis suite de vérification).
Le champ `version` du catalogue décrit le paquet du Hub (son `sha256`, son paquet) : il n'a pas changé. Le champ `version_natif` donne la version compilée ; la fiche de firmware l'affiche à la place. Les fiches elles-mêmes décrivent encore l'ancien commit : leur relecture reste à faire.

Version compilée désormais (ancienne version du catalogue, version publiée) : amb 1.3.2→v1.3.3, arctic 2.0→v2.2.0, aurora 0.8.0→v0.9.1, bytemania 1.3.1→v1.3.3, caravel 0.12.0→v1.2.2, chimeravocal 0.8.0→v1.1.1, chipbox 1.6.1-bluetoothbanter→v1.7.0-signatureshowcase, choralroot 0.41→v0.46-smk37, ctl 1.0.3→v1.1.1, dark1 1.0.6→v1.0.7, delrio 1.0→v1.0.1, dinghy 0.5→v0.6.1, duell 1.2→v1.5.1, echofield 0.2.11→v0.2.15, elixir 1.3.1→v1.5.4, estampie 0.3.8→v1.6.1, evilgenius 0.1.3→v0.1.4, felucca 1.7.0→v1.8.4, felucca8 1.6.1_and_sequences→v1.8.6, fmel 1.0→v1.3, fmini 2.5.12→v2.6.0, fomni 0.4.1→v0.5.1, frasil 3.3→v3.4.1, frodhes 0.9.11→v0.9.16, fumi 1.1.0→fumi-1.1.1, golana 1.3→v1.5.1, golanadz 0.1.0-beta→v0.2.2-beta1, grimm 2.0.2→v3.0, loom 0.15.1→v0.20.3, min1 0.2.1→v0.2.2, monk 0.10→v0.10.1, mono2k 1.9.1→v1.13, mope1 0.1.0→v0.5.0, mutable 2.1→v2.4, nachtfahrt 1.0.0→v1.0.2, niagara 0.3→v0.3.1, obervave 3.5.2→v3.5.5, perf1 0.17.0→v1.1.0, polly 0.6.4→v0.6.5, ravel 1.41.2→v1.48.0, ruido 0.7.1→v0.8.0, scintilla 0.3.2→v0.3.3, shineon 3.5→v3.5.2, skiff 2.6→v2.7.2, smileyface 1.1.5→v1.3.0-tutorialtime, spampy 1.0→v1.2-r080, x0x 1.2.2→v1.3.1.

**Refusés, laissés à leur commit précédent** (la vérification a échoué avec la nouvelle version) :
- **Dub** 1.4.3 → 1.5.0 : deux causes, corrigées dans natif.json. (1) La commande de compilation, écrite pour 1.4.3, ne générait pas `first_sets.h`. (2) La 1.5.0 appelle `getenv` à chaque image (lecture de la batterie) ; les stubs WASI du worklet ne gèrent pas l'environnement, la libc quitte et le firmware s'arrête à la première image (écran noir). `getenv` est renommé vers une fonction vide à la compilation. (3) La 1.5.0 lit le MIDI de la page sous les champs st, d1, d2 (la page envoie b0, b1, b2) : le worklet accepte les deux, sinon le PLAY de l'autre FM-1 ne l'arrête pas en tempo lié.
- **Tessera** 3.5.2 → 3.7.6 : cause trouvée, le filtre qui écarte le MIDI temps réel et la file MIDI sont passés de web/sim/sim.c à platform/core/tess_core.c, hors de portée de nos deux correctifs de construction (natif_build.sh, natif_midi.py). Ils couvrent ce fichier désormais ; en attente de la vérification.
- **ZP-12** 2.5 → 3.0 : la 3.0 range son kit d'usine dans la zone d'échantillons de sa flash (protocole 6) et son lien d'envoi appelle link.kit(), que la page ne fournissait pas. Ajouts : export sim_zl_kitv (zp12_avant.sh), zone du kit gardée secteur par secteur quand elle diffère du kit d'usine (zp12.js), link.kit dans takeZp12 (index.html). L'ancien test d'envoi attendait 16 sons d'un son de 4 s : ils ne tiennent pas (7), recalé sur 1 s.

**Écartés d'office** : Hortator, Rainbow (noms de version qui ne se comparent pas), Melodee et SLOOP3 (le catalogue est en stable, la publication est une préversion), MIDImon, Opn1 et TastyWaves (déjà plus récents que le catalogue).

## Relecture des fiches (1er décembre 2026)

Pour chacun des 50 natifs mis à jour, le document source de la fiche a été comparé entre l'ancien commit et le nouveau (lignes ajoutées + supprimées). Une fiche est à relire d'abord si son document a beaucoup changé.

| Natif | Document source | Lignes changées |
|---|---|---|
| perf1 | `docs/MANUAL.md` | 2914 |
| tessera | `MANUAL.md` | 2878 |
| mono2k | `web/manual.html` | 1302 |
| estampie | `docs/guide/guide.html` | 1231 |
| loom | `docs/MANUAL.md` | 945 |
| fmel | `firmware/src/mel.c` | 464 |
| arctic | `MANUAL.md` | 367 |
| amb | `docs/MANUAL.md` | 362 |
| felucca8 | `README.md` | 355 |
| monk | `docs/MANUAL.md` | 277 |
| ravel | `README.md` | 275 |
| dub | `docs/MANUAL.md` | 261 |
| mope1 | `README.md` | 196 |
| grimm | `MANUAL.md` | 156 |
| delrio | `README.md` | 121 |
| choralroot | `docs/MANUAL.md` | 92 |
| skiff | `README.md` | 85 |
| golana | `docs/MANUAL.md` | 85 |
| chipbox | `site/guide/index.html` | 82 |
| frodhes | `README.md` | 79 |
| fomni | `README.md` | 71 |
| duell | `docs/QUICKSTART.md` | 60 |
| frasil | `README.fr.md` | 51 |
| felucca | `README.md` | 48 |
| nachtfahrt | `docs/MANUAL.md` | 39 |
| fumi | `README.md` | 27 |
| niagara | `README.md` | 25 |
| zp12 | `README.md` | 23 |
| fmini | `docs/index.html` | 19 |
| echofield | `README.md` | 19 |
| x0x | `docs/MANUAL.md` | 18 |
| min1 | `README.md` | 18 |
| elixir | `README.md` | 10 |
| scintilla | `firmware/README.md` | 6 |
| ctl | `README.md` | 5 |
| obervave | `README.md` | 4 |
| dark1 | `docs/MANUAL.md` | 4 |
| bytemania | `README.md` | 2 |

Document inchangé (fiche toujours juste) : caravel, golanadz, mutable, polly, shineon, spampy.

Sans fiche : aurora, chimeravocal, dinghy, evilgenius, ruido, smileyface.

## Suites (1er et 2 décembre 2026)

**Régression trouvée et corrigée.** Le portage des 50 natifs avait fait reculer deux firmwares : Estampie (57ea691 remplacé par a53ecf4, un commit Felucca 1.6.1 du 15 octobre) et Golana (472914d remplacé par a4d7ca2). Les deux commits d'avant ont été rétablis (b90a7a4). Un contrôle de filiation (l'ancien commit est-il un ancêtre du nouveau ?) sur les 50 mises à jour ne trouve plus aucun recul. Estampie et Golana ont ensuite été passés sur la tête de leur branche (f336acd et dbae464) par un essai CI vérifié (42 natifs démarrent, émulé 44 réussis, 1 ignoré), puis sur main. Estampie compile sa version 0.4.0 (`version_natif`) ; Golana compile la 1.3, déjà celle du catalogue.

**Fiches relues** (FR et EN, source et `commit_source` alignés sur le commit compilé) : PERF-1, Tessera, MONO2K, LOOM-8, Estampie, puis Arctic, Amb, Felucca8 (Argo), Monk, Ravel, Dub, Fmel, Mope1, GR!MM et DelRio. Amb et Monk n'avaient que des reformulations. La fiche Fmel est écrite d'après le code source, sans doc d'utilisation.

**Restent à relire** (le test accepte une fiche en retard) : choralroot, skiff, golana, chipbox, frodhes, fomni, duell, frasil, felucca et les écarts plus petits du tableau ci-dessus, soit 26 fiches dont le `commit_source` du catalogue diffère de celui de la fiche. 14 firmwares n'ont encore aucune fiche (cause des 2 tests en échec, préexistants).
