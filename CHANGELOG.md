# 📋 Changelog

All notable changes to the Renegade Webapp will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Types of Changes
- 🎉 **Features** for new features
- 🐛 **Bug Fixes** for any bug fixes
- 📚 **Documentation** for documentation changes
- ⚡ **Performance** for performance improvements
- ♻️ **Refactor** for code refactoring
- 💄 **Styles** for styling changes
- 🧪 **Tests** for test additions/changes
- 🏗️ **Build System** for build system changes
- 🔄 **CI** for CI/CD changes
- 🧹 **Chores** for maintenance tasks
- 🔒 **Security** for security-related changes
- ⏪ **Reverts** for reverted changes

---

## **[unreleased]**

### 🎉 Features

- **RNG-1517:** SASS migration and home restucturing by @CarlosPedraza456 in [#1014](https://github.com/MyRenegadeApp/rng-webapp/pull/1014)
- Add pnpm-lock.yaml and update .gitignore to exclude YAML files by @mxwmnn

### 🧹 Chores

- Remove pnpm-lock.yaml from .gitignore by @mxwmnn

## [**1.17.5]** - 2025-09-02

### 🎉 Features

- **RNG-1608:** Added lounge name (#1039) by @lena0099 in [#1039](https://github.com/MyRenegadeApp/rng-webapp/pull/1039)

### 🐛 Bug Fixes

- **RNG-1599:** Add currency validation for transactions (#1034) by @cjma14 in [#1034](https://github.com/MyRenegadeApp/rng-webapp/pull/1034)

## [**1.17.4]** - 2025-08-28

### 🐛 Bug Fixes

- **aasa-assetlink:** Add new app ID for development in apple-app-site-association by @mxwmnn

## [**1.17.3]** - 2025-08-28

### 🐛 Bug Fixes

- **aasa-assetlink:** Update apple-app-site-association for new app credentials by @mxwmnn

## [**1.17.2]** - 2025-08-27

### 🐛 Bug Fixes

- **assetlinks:** Update SHA-256 fingerprints for Android apps in assetlinks.json by @mxwmnn

## [**1.16.7]** - 2025-08-27

### 🐛 Bug Fixes

- **changelog:** Update CHANGELOG.md (#1007) by @github-actions[bot] in [#1007](https://github.com/MyRenegadeApp/rng-webapp/pull/1007)

### 🧹 Chores

- Enhance app deployment workflow (#1028) by @mxwmnn in [#1028](https://github.com/MyRenegadeApp/rng-webapp/pull/1028)

## [**1.16.6]** - 2025-08-27

### 🐛 Bug Fixes

- Add vite-plugin-static-copy for static asset management (#1027) by @mxwmnn in [#1027](https://github.com/MyRenegadeApp/rng-webapp/pull/1027)

## [**1.16.5]** - 2025-08-27

### 🐛 Bug Fixes

- **vault:** Switch network - After click send, clicking other networks has no reaction (#1015) by @alframirezRenegade in [#1015](https://github.com/MyRenegadeApp/rng-webapp/pull/1015)
- **vault:** Vault Transactions - Withdrawal with numbers 2-9 not possible (#1016) by @alframirezRenegade in [#1016](https://github.com/MyRenegadeApp/rng-webapp/pull/1016)
- **aasa-assetlink:** Fix assetlink and aasa (#1024) by @mxwmnn in [#1024](https://github.com/MyRenegadeApp/rng-webapp/pull/1024)

### 🧹 Chores

- **accent:** Update pull request title format in accent-push workflow by @mxwmnn
- **accent:** Updated translations by @github-actions[bot] in [#997](https://github.com/MyRenegadeApp/rng-webapp/pull/997)

## [**1.16.1]** - 2025-08-22

### 🐛 Bug Fixes

- **RNG-1558:** Fixed claimDialog styles, fixed highlight animation (#1002) by @lena0099 in [#1002](https://github.com/MyRenegadeApp/rng-webapp/pull/1002)
- **RNG-1562:** Sign up flow (#999) by @lena0099 in [#999](https://github.com/MyRenegadeApp/rng-webapp/pull/999)

## [**1.16.0]** - 2025-08-19

### 🎉 Features

- **RNG-1511:** 1511 optimization (#961) by @gibercode in [#961](https://github.com/MyRenegadeApp/rng-webapp/pull/961)

## [**1.15.15]** - 2025-08-18

### 🎉 Features

- **RNG-1528:** Add claim Priority Pass refund (#986) by @lena0099 in [#986](https://github.com/MyRenegadeApp/rng-webapp/pull/986)

### 🐛 Bug Fixes

- **RNG-1565:** Fix i18n on main benefit page (#990) by @serhiivashchenko333 in [#990](https://github.com/MyRenegadeApp/rng-webapp/pull/990)
- **RNG-1298:** Fix distance between the title asset and the header (#985) by @serhiivashchenko333 in [#985](https://github.com/MyRenegadeApp/rng-webapp/pull/985)
- Fixed lifi sdk error about invalid chain (#989) by @alframirezRenegade in [#989](https://github.com/MyRenegadeApp/rng-webapp/pull/989)
- **RNG-1560:** Added min-heights (#981) by @lena0099 in [#981](https://github.com/MyRenegadeApp/rng-webapp/pull/981)
- **RNG-1270:** Update enable biometric page (#971) by @serhiivashchenko333 in [#971](https://github.com/MyRenegadeApp/rng-webapp/pull/971)

### 🧹 Chores

- Update Xcode version to 16.4 in iOS build workflow by @mxwmnn
- Update Xcode version to 16.4 in app deployment workflow by @mxwmnn

## [**1.15.12]** - 2025-08-13

### 🐛 Bug Fixes

- Fixed routing problem in externals wallet conection for create zyptocards, fixed the reown close modal when connect (#974)

Co-authored-by: Alfredo Ramirez <alframirezg@gmail.com> by @alframirezRenegade in [#974](https://github.com/MyRenegadeApp/rng-webapp/pull/974)
- **RNG-1513:** Fixed animation "transactions internal/external" (#973) by @lena0099 in [#973](https://github.com/MyRenegadeApp/rng-webapp/pull/973)
- **RNG-1512:** Fixed top and bottom padding "sign up and language screen" (#972) by @lena0099 in [#972](https://github.com/MyRenegadeApp/rng-webapp/pull/972)

## [**1.15.9]** - 2025-08-12

### 🎉 Features

- Changed the librarys of walletConnect to Reown (#967) by @alframirezRenegade in [#967](https://github.com/MyRenegadeApp/rng-webapp/pull/967)
- RNG-1468-webcard-&-translation-fixes (#966) by @Aaron13506 in [#966](https://github.com/MyRenegadeApp/rng-webapp/pull/966)

## [**1.15.6]** - 2025-08-12

### 🐛 Bug Fixes

- **RNG-1468, RNG-1521, RNG-1522, RNG-1523:** Web3card, translation and settings option fix (#936) by @Aaron13506 in [#936](https://github.com/MyRenegadeApp/rng-webapp/pull/936)
- **PriorityPassFixes:** Fixed fonts, focus, list faq (#941) by @lena0099 in [#941](https://github.com/MyRenegadeApp/rng-webapp/pull/941)
- Fix virtual card issue, now you can see if you have an hosted card active or pending (#955) by @coronelcesar7 in [#955](https://github.com/MyRenegadeApp/rng-webapp/pull/955)
- Fix Info.plist Priority Pass location (#960) by @serhiivashchenko333 in [#960](https://github.com/MyRenegadeApp/rng-webapp/pull/960)

## [**1.15.3]** - 2025-08-09

### ♻️ Refactor

- **useStake:** Separate promises for NewStake and WithdrawalStake events to improve clarity and maintainability (#956) by @mxwmnn in [#956](https://github.com/MyRenegadeApp/rng-webapp/pull/956)

## [**1.15.0]** - 2025-08-08

### 🎉 Features

- **useStake:** Optimize event fetching by using Promise.all for batch processing of NewStake and WithdrawalStake events (#951) by @mxwmnn in [#951](https://github.com/MyRenegadeApp/rng-webapp/pull/951)

## [**1.14.11]** - 2025-08-07

### 🎉 Features

- **1.14.10:** [staging] (#945) by @mxwmnn in [#945](https://github.com/MyRenegadeApp/rng-webapp/pull/945)

### 🐛 Bug Fixes

- Merge pull request #944 from MyRenegadeApp/docs/changelog by @github-actions[bot] in [#944](https://github.com/MyRenegadeApp/rng-webapp/pull/944)

## [**1.14.9]** - 2025-08-06

### 🎉 Features

- **RNG-1222:** Merge pull request #932 from MyRenegadeApp/release/v1.15.0-pre.4ad2b14a-develop by @mxwmnn in [#932](https://github.com/MyRenegadeApp/rng-webapp/pull/932)

## [**1.14.8]** - 2025-08-04

### 🎉 Features

- Resolve the old revert conflict (#916) by @alframirezRenegade in [#916](https://github.com/MyRenegadeApp/rng-webapp/pull/916)
- **perks:** Fix/resolve revertconflict (#917) by @alframirezRenegade in [#917](https://github.com/MyRenegadeApp/rng-webapp/pull/917)

## [**1.14.7]** - 2025-08-04

### 🎉 Features

- Merge pull request #913 from MyRenegadeApp/release/v1.15.0-pre.ff6766c0-develop by @mxwmnn in [#913](https://github.com/MyRenegadeApp/rng-webapp/pull/913)

## [**1.14.4]** - 2025-07-30

### 🎉 Features

- Merge pull request #892 from MyRenegadeApp/release/v1.14.4-pre.adea537d-develop by @mxwmnn in [#892](https://github.com/MyRenegadeApp/rng-webapp/pull/892)

## [**1.14.3]** - 2025-07-30

### 🎉 Features

- [zypto] Merge zypto develop by @mxwmnn in [#783](https://github.com/MyRenegadeApp/rng-webapp/pull/783)
- Build(1.9.4): [staging] by @mxwmnn in [#817](https://github.com/MyRenegadeApp/rng-webapp/pull/817)
- Merge pull request #889 from MyRenegadeApp/release/v1.14.2-develop by @mxwmnn in [#889](https://github.com/MyRenegadeApp/rng-webapp/pull/889)
- Merge pull request #890 from MyRenegadeApp/release/v1.14.3-pre.f336f777-develop by @mxwmnn in [#890](https://github.com/MyRenegadeApp/rng-webapp/pull/890)

### 🧹 Chores

- **app-deploy:** Update conditional for build job to use startsWith for 'chore' messages by @mxwmnn

## [**1.14.10]** - 2025-08-07

### ♻️ Refactor

- Remove artifact upload for WALLETCONNECT_PROJECT_ID in app-deploy workflow by @mxwmnn

### 🎉 Features

- Expose and upload WALLETCONNECT_PROJECT_ID as an artifact in app-deploy workflow by @mxwmnn
- **RNG-1452:** Fix ios push notification (#897) by @serhiivashchenko333 in [#897](https://github.com/MyRenegadeApp/rng-webapp/pull/897)
- **1409:** Correct infinite scroll pagination logic (#896) by @cjma14 in [#896](https://github.com/MyRenegadeApp/rng-webapp/pull/896)
- **transactions:** Optimize transaction processing and enhance account loading (#920) by @mxwmnn in [#920](https://github.com/MyRenegadeApp/rng-webapp/pull/920)
- **RNG-1228:** Priority Pass (#898) by @lena0099 in [#898](https://github.com/MyRenegadeApp/rng-webapp/pull/898)
- **useStake:** Optimize event fetching by batching block queries for NewStake and WithdrawalStake events (#939) by @mxwmnn in [#939](https://github.com/MyRenegadeApp/rng-webapp/pull/939)
- Migration from useCountriesStore to useApiQuery requests (#862) by @gibercode in [#862](https://github.com/MyRenegadeApp/rng-webapp/pull/862)

### 🐛 Bug Fixes

- Update app-deploy workflow to use staging branch and correct environment variable typo by @mxwmnn
- Add debug step for WALLETCONNECT_PROJECT_ID in app-deploy workflow by @mxwmnn
- Update condition in app-deploy workflow to use quotes for string comparison by @mxwmnn
- Walletconnect variable fixed (#893) by @alframirezRenegade in [#893](https://github.com/MyRenegadeApp/rng-webapp/pull/893)
- Fix preview order web3card (#899) by @serhiivashchenko333 in [#899](https://github.com/MyRenegadeApp/rng-webapp/pull/899)
- Remove gender from SignUp Flow (#902) by @serhiivashchenko333 in [#902](https://github.com/MyRenegadeApp/rng-webapp/pull/902)
- **zypto:** Add check user's email before creating a cardholder (#909) by @serhiivashchenko333 in [#909](https://github.com/MyRenegadeApp/rng-webapp/pull/909)
- **RNG-1489, RNG-1490, RNG-1491, RNG-1492, RNG-1493, RNG-1494:** Hover effects and cursor pointer (#906) by @Aaron13506 in [#906](https://github.com/MyRenegadeApp/rng-webapp/pull/906)
- Update font URLs in typography SASS file to use absolute paths (#910) by @mxwmnn in [#910](https://github.com/MyRenegadeApp/rng-webapp/pull/910)
- Fix rewardsTransactionsHistory and ZyptoHomeCard (#922) by @coronelcesar7 in [#922](https://github.com/MyRenegadeApp/rng-webapp/pull/922)
- **RNG-1507:** Descriptive Error Message if rate limited (#925) by @serhiivashchenko333 in [#925](https://github.com/MyRenegadeApp/rng-webapp/pull/925)
- **StrigaTransaction|RewardsTransactionList:** Enhance account ID retrieval logic in StrigaTransactionAdapter (#926) by @mxwmnn in [#926](https://github.com/MyRenegadeApp/rng-webapp/pull/926)
- **RNG-1509:** Fix ios notification after logout (#931) by @serhiivashchenko333 in [#931](https://github.com/MyRenegadeApp/rng-webapp/pull/931)
- **1485:** Handle OTP expiration by resetting the counter and enabling resending (#942) by @cjma14 in [#942](https://github.com/MyRenegadeApp/rng-webapp/pull/942)
- Fix badge missing and eslint problems (#938) by @coronelcesar7 in [#938](https://github.com/MyRenegadeApp/rng-webapp/pull/938)

### 🧹 Chores

- Update accent-push workflow permissions and modify pull request branch deletion behavior by @mxwmnn
- **capacitorv7upgrade:** Update package.json to use capactior v7+ and update iOS project settings (#911) by @mxwmnn in [#911](https://github.com/MyRenegadeApp/rng-webapp/pull/911)
- **RNG-1499:** Update browser support and dependencies in package.json and pnpm-lock.yaml (#924) by @mxwmnn in [#924](https://github.com/MyRenegadeApp/rng-webapp/pull/924)
- Update commit parser rules and workflow conditions (#940) by @mxwmnn in [#940](https://github.com/MyRenegadeApp/rng-webapp/pull/940)
- Update commit parser rules in cliff.toml to maintain consistency by @mxwmnn

## [**1.14.2]** - 2025-07-30

### 🎉 Features

- Update translations (#878) by @github-actions[bot] in [#878](https://github.com/MyRenegadeApp/rng-webapp/pull/878)

### 🐛 Bug Fixes

- Update app-deploy workflow for staging branch and fix environment variable typo by @mxwmnn
- **RNG-1104:** Fix original amount transaction in rewards (#887) by @lena0099 in [#887](https://github.com/MyRenegadeApp/rng-webapp/pull/887)
- **RNG-1464:** Fix zypto card view (#883) by @serhiivashchenko333 in [#883](https://github.com/MyRenegadeApp/rng-webapp/pull/883)

## [**1.14.0]** - 2025-07-29

### 🎉 Features

- **RNG-1462:** Update zypto transaction details page (#882) by @serhiivashchenko333 in [#882](https://github.com/MyRenegadeApp/rng-webapp/pull/882)

## [**1.13.0]** - 2025-07-28

### 🎉 Features

- **RNG-1463:** Added new Zypto download report (#864) by @lena0099 in [#864](https://github.com/MyRenegadeApp/rng-webapp/pull/864)

### 🐛 Bug Fixes

- Zypto bugs (#868) by @coronelcesar7 in [#868](https://github.com/MyRenegadeApp/rng-webapp/pull/868)

## [**1.12.4]** - 2025-07-25

### 🐛 Bug Fixes

- **RNG-1389:** Next button is not placed correctly (#873) by @cjma14 in [#873](https://github.com/MyRenegadeApp/rng-webapp/pull/873)
- Wagmi connect change for zypto conection page (#872) by @alframirezRenegade in [#872](https://github.com/MyRenegadeApp/rng-webapp/pull/872)
- Benefits bugs (#869) by @coronelcesar7 in [#869](https://github.com/MyRenegadeApp/rng-webapp/pull/869)
- Update translations (#874) by @github-actions[bot] in [#874](https://github.com/MyRenegadeApp/rng-webapp/pull/874)

## [**1.12.3]** - 2025-07-24

### 🐛 Bug Fixes

- Fix price on popup order web3cards (#867) by @serhiivashchenko333 in [#867](https://github.com/MyRenegadeApp/rng-webapp/pull/867)
- **RNG-1448:** Fix out jurisdiction striga (#865) by @serhiivashchenko333 in [#865](https://github.com/MyRenegadeApp/rng-webapp/pull/865)
- **RNG-987:** Fix card transaction detail revamp (#866) by @serhiivashchenko333 in [#866](https://github.com/MyRenegadeApp/rng-webapp/pull/866)

## [**1.12.2]** - 2025-07-23

### 🐛 Bug Fixes

- **RNG-1272:** Fix Blur on top sign-up flow (#860) by @serhiivashchenko333 in [#860](https://github.com/MyRenegadeApp/rng-webapp/pull/860)

### 🧹 Chores

- **ci:** Simplify conditions in iOS build workflow (#850) by @mxwmnn

## [**1.12.1]** - 2025-07-23

### 🎉 Features

- **RNG-1006:** Update zypto transaction details (#853) by @serhiivashchenko333 in [#853](https://github.com/MyRenegadeApp/rng-webapp/pull/853)

### 🐛 Bug Fixes

- **RNG-1074:** Fixed tests (setting page) and added tests for new points (#854) by @lena0099 in [#854](https://github.com/MyRenegadeApp/rng-webapp/pull/854)
- Integrate Zypto card availability in AddCardModal and WaitingList components (#856) by @mxwmnn in [#856](https://github.com/MyRenegadeApp/rng-webapp/pull/856)
- Update translations (#857) by @github-actions[bot] in [#857](https://github.com/MyRenegadeApp/rng-webapp/pull/857)
- Update translations (#858) by @github-actions[bot] in [#858](https://github.com/MyRenegadeApp/rng-webapp/pull/858)

## [**1.12.0]** - 2025-07-21

### 🎉 Features

- **RNG-1299:** Fixed bugs, Added scan address, popup (#846) by @lena0099 in [#846](https://github.com/MyRenegadeApp/rng-webapp/pull/846)
- **RNG-1299:** Updated translations #850 by @github-actions[bot] in [#850](https://github.com/MyRenegadeApp/rng-webapp/pull/850)

### 🐛 Bug Fixes

- **RNG-1398:** Update the color of the share details and save a receipt (#847) by @serhiivashchenko333 in [#847](https://github.com/MyRenegadeApp/rng-webapp/pull/847)

### 🧹 Chores

- **ci:** Remove unused inputs from iOS build workflow (#849) by @mxwmnn in [#849](https://github.com/MyRenegadeApp/rng-webapp/pull/849)

## [**1.11.0]** - 2025-07-18

### 🎉 Features

- Integrate zypto card availability flag in AllCards component (#842) by @mxwmnn in [#842](https://github.com/MyRenegadeApp/rng-webapp/pull/842)

### 🐛 Bug Fixes

- **RNG-594:** Email-register-validation (#841) by @Aaron13506 in [#841](https://github.com/MyRenegadeApp/rng-webapp/pull/841)

### 🧹 Chores

- Update CHANGELOG for version 1.10.1 and 1.10.0 by @mxwmnn

## [**1.10.1]** - 2025-07-17

### 🎉 Features

- Update translations (#829) by @github-actions[bot] in [#829](https://github.com/MyRenegadeApp/rng-webapp/pull/829)

## [**1.10.0]** - 2025-07-17

### 🎉 Features

- **RNG-1350:** Added help centre (#799) by @lena0099 in [#799](https://github.com/MyRenegadeApp/rng-webapp/pull/799)
- **RNG-1309:** Fixed benefits bugs RNG-1305,RNG-1308, RNG-1309, RNG-1310 (#795) by @lena0099 in [#795](https://github.com/MyRenegadeApp/rng-webapp/pull/795)
- Initial setup initVueQuery (#798) by @coronelcesar7 in [#798](https://github.com/MyRenegadeApp/rng-webapp/pull/798)
- **RNG-1390:** Fixed invoke tours (#807) by @lena0099 in [#807](https://github.com/MyRenegadeApp/rng-webapp/pull/807)
- **RNG-1314:** Add zypto rewards to rewards adaptor (#806) by @serhiivashchenko333 in [#806](https://github.com/MyRenegadeApp/rng-webapp/pull/806)
- Walletconnect added to options for zyptocards payments (#805) by @alframirezRenegade in [#805](https://github.com/MyRenegadeApp/rng-webapp/pull/805)
- **RNG-1410:** Fixed benefits bugs (#832) by @lena0099 in [#832](https://github.com/MyRenegadeApp/rng-webapp/pull/832)
- UseApiQuery wrapper, refetc handler and unit test (#826) by @gibercode in [#826](https://github.com/MyRenegadeApp/rng-webapp/pull/826)
- Display zypto card fees (#831) by @coronelcesar7 in [#831](https://github.com/MyRenegadeApp/rng-webapp/pull/831)
- **ci:** Change release branch in app deploy workflow from 'main' to 'develop' (#837) by @mxwmnn in [#837](https://github.com/MyRenegadeApp/rng-webapp/pull/837)

### 🐛 Bug Fixes

- **app-deploy:** Set release branch to 'main' for version increment
- **zypto:** Fix zypto second level kyc flow by @vashenko49
- **app-deploy:** Remove Android AAB dependency from create release branch by @mxwmnn
- **RNG-1315:** Notification-settings-dev (#793) by @Aaron13506 in [#793](https://github.com/MyRenegadeApp/rng-webapp/pull/793)
- Fix locates to refund transactions by @vashenko49
- Incorrect message in success modal for send transaction (#797) by @alframirezRenegade in [#797](https://github.com/MyRenegadeApp/rng-webapp/pull/797)
- Added dynamic loading of Renegade fee Zypto from the API (#813) by @serhiivashchenko333 in [#813](https://github.com/MyRenegadeApp/rng-webapp/pull/813)
- Fix aditional word by @coronelcesar7
- **RNG-1290:** Fixed OTP and Password desktop screens (#777) by @serhiivashchenko333 in [#777](https://github.com/MyRenegadeApp/rng-webapp/pull/777)
- **ci:** Update app deploy workflow permissions (#830) by @mxwmnn in [#830](https://github.com/MyRenegadeApp/rng-webapp/pull/830)
- **ci:** Add deployment permissions to app deploy workflow (#834) by @mxwmnn in [#834](https://github.com/MyRenegadeApp/rng-webapp/pull/834)
- Swap validation error with integrator (#836) by @alframirezRenegade in [#836](https://github.com/MyRenegadeApp/rng-webapp/pull/836)
- Error from max button in send page from vault (#803) by @alframirezRenegade in [#803](https://github.com/MyRenegadeApp/rng-webapp/pull/803)

### 🧹 Chores

- **app-deploy:** Restrict Android AAB build to staging branch only by @mxwmnn
- New translations by @mxwmnn in [#796](https://github.com/MyRenegadeApp/rng-webapp/pull/796)
- New translations by @github-actions[bot] in [#800](https://github.com/MyRenegadeApp/rng-webapp/pull/800)
- Update translations (#808) by @github-actions[bot] in [#808](https://github.com/MyRenegadeApp/rng-webapp/pull/808)

## [**1.9.0]** - 2025-07-04

### 🎉 Features

- [zypto] Merge zypto develop (#780) by @alframirezRenegade in [#780](https://github.com/MyRenegadeApp/rng-webapp/pull/780)
- [zypto] Merge zypto develop with translations by @mxwmnn in [#781](https://github.com/MyRenegadeApp/rng-webapp/pull/781)

### 🐛 Bug Fixes

- **RNG-1266:** Fix Elipses are blurry in the sign up/in page (#774) by @serhiivashchenko333 in [#774](https://github.com/MyRenegadeApp/rng-webapp/pull/774)
- Fixed the broken refund transactions coming from Striga by @vashenko49
- **zypto:** Fix zypto kyc flow by @vashenko49
- **zypto:** Fix zypto kyc flow (#787) by @serhiivashchenko333 in [#787](https://github.com/MyRenegadeApp/rng-webapp/pull/787)
- **zypto:** Fix zypto kyc flow by @vashenko49

### 🧹 Chores

- **app-deploy:** Update tag creation condition to include staging and main branches

## [**1.8.4]** - 2025-07-01

### 🎉 Features

- **RNG-1278:** Add changelog generation workflow and initial changelog file (#760) by @mxwmnn in [#760](https://github.com/MyRenegadeApp/rng-webapp/pull/760)

### 🏗️ Build System

- Reuse build from app-deploy by @mxwmnn
- Sanitize branchname by @mxwmnn
- Change prov certificate for iOS Builds by @mxwmnn

### 🐛 Bug Fixes

- Fix download file on ios (#752) by @serhiivashchenko333 in [#752](https://github.com/MyRenegadeApp/rng-webapp/pull/752)
- [benefits] gas fee popup (#754) by @alframirezRenegade in [#754](https://github.com/MyRenegadeApp/rng-webapp/pull/754)
- Fixed syntax error, simplified main job, created dedicated test job by @mxwmnn
- **RNG-1262:** Fix home page (#761) by @serhiivashchenko333 in [#761](https://github.com/MyRenegadeApp/rng-webapp/pull/761)
- **RNG-1260:** Fix SignUp flow iOS (#755) by @serhiivashchenko333 in [#755](https://github.com/MyRenegadeApp/rng-webapp/pull/755)
- **RNG-1286_RNG-1287:** Fix sign up back button and add senior age validation by @vashenko49
- **RNG-1286_RNG-1287:** Fix sign up back button and add senior age validation by @vashenko49
- **RNG-1289:** Fix OTP desktop dev by @vashenko49
- **RNG-1285:** Replace illustrations for the vault onboarding to images attached below (#765) by @serhiivashchenko333 in [#765](https://github.com/MyRenegadeApp/rng-webapp/pull/765)
- **RNG-1288:** Fix scroll on sign in form (#766) by @serhiivashchenko333 in [#766](https://github.com/MyRenegadeApp/rng-webapp/pull/766)
- **RNG-1291:** Fix Homepage desktop "no account yet" (#767) by @serhiivashchenko333 in [#767](https://github.com/MyRenegadeApp/rng-webapp/pull/767)
- **RNG-1267:** Fix style forgot password page (#768) by @serhiivashchenko333 in [#768](https://github.com/MyRenegadeApp/rng-webapp/pull/768)
- **RNG-1267:** Fix currency icon in a setting list by @vashenko49
- **RNG-1267:** Fix logOut function by @vashenko49
- **RNG-1290:** Fix OTP and Password desktop screens (#769) by @serhiivashchenko333 in [#769](https://github.com/MyRenegadeApp/rng-webapp/pull/769)

### 📚 Documentation

- Update CHANGELOG.md, Enhanced formatting for better readability. by @mxwmnn
- Update app-deploy workflow to enhance commit message formatting and link pull requests by @mxwmnn

### 🔄 CI

- Fix grouping by @mxwmnn
- Add configuration for automated changelog generation, added cliff.toml for reduced complexity by @mxwmnn
- Use github action, no manual install by @mxwmnn
- Add GitHub token to changelog generation step for authentication by @mxwmnn
- Add iOS build workflow for any branch with environment configuration by @mxwmnn
- Update GitHub token for changelog generation and reduce artifact retention days in iOS build workflow by @mxwmnn
- Add GitHub token to changelog generation step for improved authentication by @mxwmnn
- Trigger manual from any branch cloudflare pages with desired env and gitcliff optimizations by @mxwmnn
- Ci(changelog_app_deploy_accent): enhanced cliff.toml for beautiful
changelog, updated xcode-version for IPA build to 16.4(latest version),
consistency in accent title for conventional commits. by @mxwmnn

### 🧹 Chores

- Chore(docs): organized docs and created internal comprehensive
documentation, updated readme.md by @mxwmnn
- Chore(app-deploy): revert xcode-version bump due to not supported by
action-script by @mxwmnn
- **gh_action_iOS:** Replaced provisioning name from certificate by @mxwmnn
- **gh_ios:** Add project gh plist and rename in build workflow by @mxwmnn

## [**1.8.2]** - 2025-06-06

### 🧪 Tests

- Trigger workflow to verify version >1.8.1 by @mxwmnn

## [**1.8.1]** - 2025-06-05

### 🎉 Features

- [cypress] disabled e2e testing by @german-blasco
- Update assetlinks.json to include get_login_creds permission by @german-blasco
- [crypto] testing e2e of crypto section (#744) by @alframirezRenegade in [#744](https://github.com/MyRenegadeApp/rng-webapp/pull/744)

### 🐛 Bug Fixes

- [selectLenguage] the user can close the dropdown (#732) by @alframirezRenegade in [#732](https://github.com/MyRenegadeApp/rng-webapp/pull/732)
- [stake] staking desktop pop-ups (#734) by @alframirezRenegade in [#734](https://github.com/MyRenegadeApp/rng-webapp/pull/734)
- [sign up] sign up form error (#733) by @alframirezRenegade in [#733](https://github.com/MyRenegadeApp/rng-webapp/pull/733)
- Fix checkout copy by @coronelcesar7
- Fix copys by @coronelcesar7
- Fix by @coronelcesar7
- Fix close modal by @coronelcesar7
- Fix rngErrorclaim RNG and copy button and future benefits by @coronelcesar7
- Fix in the categoryModaland home page by @coronelcesar7
- Fix in benefitsMain by @coronelcesar7
- [dropdownMenu] the search bar close the menu (#743) by @alframirezRenegade in [#743](https://github.com/MyRenegadeApp/rng-webapp/pull/743)
- Fix transactions currency (#745) by @serhiivashchenko333 in [#745](https://github.com/MyRenegadeApp/rng-webapp/pull/745)

### 🔄 CI

- [cypress] disabled e2e testing by @german-blasco
- Force re-trigger workflow for correct version numbering by @mxwmnn

### 🧪 Tests

- Trigger workflow to verify correct version calculation after removing 2.x.x tags by @mxwmnn

## [**1.8.0]** - 2025-05-20

### 🎉 Features

- [home] adapted homescreen for smaller screens
- Add benefit to one transaction page (#720) by @serhiivashchenko333 in [#720](https://github.com/MyRenegadeApp/rng-webapp/pull/720)
- **RNG-922:** Add transaction filters - date (#721) by @lena0099 in [#721](https://github.com/MyRenegadeApp/rng-webapp/pull/721)

### 🐛 Bug Fixes

- [send] change the network name and native currency name in send page (#703) by @alframirezRenegade in [#703](https://github.com/MyRenegadeApp/rng-webapp/pull/703)
- [assets] coingecko error in fetch assets and history error in assets (#699) by @alframirezRenegade in [#699](https://github.com/MyRenegadeApp/rng-webapp/pull/699)
- [ci] updated version extraction system
- [ci] updated version extraction system
- [ci] updated version extraction system
- [ci] updated version extraction system
- [ci] updated version extraction system
- [transactions] more parsing for names
- **RNG-1210:** Update financial dashboard (#714) by @lena0099 in [#714](https://github.com/MyRenegadeApp/rng-webapp/pull/714)
- **RNG-1209:** Fixed invalid date (#724) by @lena0099 in [#724](https://github.com/MyRenegadeApp/rng-webapp/pull/724)
- **RNG-1217:** Fixed desktop version for transaction (#722) by @lena0099 in [#722](https://github.com/MyRenegadeApp/rng-webapp/pull/722)

### 🔄 CI

- Updated version number extraction
- Updated version number extraction
- Removed version number extraction
- Removed version number extraction
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] e2e tests on the pipeline
- [cypress] disabled e2e testing by @german-blasco
- [cypress] disabled e2e testing by @german-blasco
- [cypress] disabled e2e testing by @german-blasco

### 🧹 Chores

- [ci] updated semver generation
- (merge) in [#649](https://github.com/MyRenegadeApp/rng-webapp/pull/649)
- [ci] updated accent merge strategy
- [ci] updated version extraction system

## [**1.7.4]** - 2025-04-14

### 🎉 Features

- Infinite scroll and placeholders in the selectBenefits page (#687) by @coronelcesar7 in [#687](https://github.com/MyRenegadeApp/rng-webapp/pull/687)

### 🐛 Bug Fixes

- [my-squad] fixed transaction history for my squad page
- [my-squad] fixed transaction history for my squad page
- **RNG-1052:** Fixed dropdown scroll and modal height (#698) by @lena0099 in [#698](https://github.com/MyRenegadeApp/rng-webapp/pull/698)

### 🧹 Chores

- [ci] restricted version reevaluation to non dev branches

## [**1.7.3]** - 2025-04-14

### 🐛 Bug Fixes

- [zypto] fixed zypto amount not loading

## [**1.7.2]** - 2025-04-14

### 🐛 Bug Fixes

- [home] fixed reactivity on home page tiles

## [**1.7.1]** - 2025-04-11

### 🐛 Bug Fixes

- [transactions] fixed and ID long messages

## [**1.7.0]** - 2025-04-11

### 🎉 Features

- **RNG-1175:** Updated external beneficiary (#688) by @lena0099 in [#688](https://github.com/MyRenegadeApp/rng-webapp/pull/688)

## [**1.6.2]** - 2025-04-11

### 🐛 Bug Fixes

- [transactions] fixed duplicated transactions plus transactions on the same day being overwritten

## [**1.6.0]** - 2025-04-11

### 🎉 Features

- **rng-1136:** Minor changes to otp screen kyc striga (#643) by @lena0099 in [#643](https://github.com/MyRenegadeApp/rng-webapp/pull/643)
- **RNG-1148:** Update design waiting kyc striga (#675) by @serhiivashchenko333 in [#675](https://github.com/MyRenegadeApp/rng-webapp/pull/675)
- **RNG-1028:** Asset report (#637) by @lena0099 in [#637](https://github.com/MyRenegadeApp/rng-webapp/pull/637)
- **RNG-985:** Redeem RNG rewards (#547) by @lena0099 in [#547](https://github.com/MyRenegadeApp/rng-webapp/pull/547)
- (transactions) modified transaction details and added hour of transaction on striga transaction adapter
- **RNG-1148:** Set default page in settings desktop (#679) by @serhiivashchenko333 in [#679](https://github.com/MyRenegadeApp/rng-webapp/pull/679)
- (my-squad) multiple transaction fixes
- **RNG-1130:** Add back button to desktop settings page (#689) by @serhiivashchenko333 in [#689](https://github.com/MyRenegadeApp/rng-webapp/pull/689)
- [feature-flags] migrated flags to launchdarkly and segmented testing groups
- [feature-flags] migrated flags to launchdarkly and segmented testing groups

### 🐛 Bug Fixes

- (crypto) fixed issue caused by RNG-1075, now users can save beneficiaries again (#667) by @german-blasco in [#667](https://github.com/MyRenegadeApp/rng-webapp/pull/667)
- (logger) removed pino logger
- **RNG-1146:** Fix sign up enter password screen (#670) by @serhiivashchenko333 in [#670](https://github.com/MyRenegadeApp/rng-webapp/pull/670)
- [history] polygon history don't charge (#673) by @alframirezRenegade in [#673](https://github.com/MyRenegadeApp/rng-webapp/pull/673)
- **RNG-1145:** Set 5 minutes expired time email otp to FE side (#671) by @serhiivashchenko333 in [#671](https://github.com/MyRenegadeApp/rng-webapp/pull/671)
- **RNG-1182:** Fix pending icon in preview one transaction (#683) by @serhiivashchenko333 in [#683](https://github.com/MyRenegadeApp/rng-webapp/pull/683)
- (benefits) multiple fixes (#685) by @coronelcesar7 in [#685](https://github.com/MyRenegadeApp/rng-webapp/pull/685)
- **RNG-1152:** Fix money received from internal transfers is set as sent type (#686) by @serhiivashchenko333 in [#686](https://github.com/MyRenegadeApp/rng-webapp/pull/686)

### 🧹 Chores

- (loggers) testing pino logger for grafana observability (#666) by @german-blasco in [#666](https://github.com/MyRenegadeApp/rng-webapp/pull/666)
- (logger) fully implemented pino logger
- (grafana) added app version and compilation number
- [feature-flags] added launchdarkly feature flags
- [feature-flags] added launchdarkly feature flags

## [**1.5.21]** - 2025-04-04

### 🐛 Bug Fixes

- [stake] staking bugs (#661) by @alframirezRenegade in [#661](https://github.com/MyRenegadeApp/rng-webapp/pull/661)

## [**1.5.20]** - 2025-04-04

### 🐛 Bug Fixes

- [stake] insuficient gas fee (#663) by @german-blasco in [#663](https://github.com/MyRenegadeApp/rng-webapp/pull/663)

### 🧹 Chores

- (swap) updated lifi module

## [**1.5.19]** - 2025-04-04

### 🐛 Bug Fixes

- (SOURCEMAPS) added sourcemaps to grafana

## [**1.5.18]** - 2025-04-04

### 🐛 Bug Fixes

- (SOURCEMAPS) added sourcemaps to grafana

## [**1.5.17]** - 2025-04-04

### 🐛 Bug Fixes

- (stake) state management improvements

## [**1.5.16]** - 2025-04-04

### 🐛 Bug Fixes

- (stake) state management improvements

## [**1.5.15]** - 2025-04-03

### 🐛 Bug Fixes

- (crypto) fixed broken navigation in crypto tab

## [**1.5.14]** - 2025-04-03

### 🐛 Bug Fixes

- **RNG-1104:** Fix eur to rng in rewards page (#653) by @lena0099 in [#653](https://github.com/MyRenegadeApp/rng-webapp/pull/653)

## [**1.5.13]** - 2025-04-03

### 🐛 Bug Fixes

- **RNG-1151:** Removed the initiation of kyc tier 2 by the client (#646) by @serhiivashchenko333 in [#646](https://github.com/MyRenegadeApp/rng-webapp/pull/646)
- **RNG-1140:** Fixed button position, and rng-1139 (#647) by @lena0099 in [#647](https://github.com/MyRenegadeApp/rng-webapp/pull/647)
- **RNG-1137:** Fixed navigation menu on the password registration screen (#645) by @lena0099 in [#645](https://github.com/MyRenegadeApp/rng-webapp/pull/645)

## [**1.5.12]** - 2025-04-03

### 🐛 Bug Fixes

- [stake] remove automatic renewal (#644) by @alframirezRenegade in [#644](https://github.com/MyRenegadeApp/rng-webapp/pull/644)

## [**1.5.11]** - 2025-04-03

### 🐛 Bug Fixes

- [ci] updated pipeline to set up java 21

## [**1.5.9]** - 2025-04-02

### 🐛 Bug Fixes

- [gradle] updated gradle version by @german-blasco

## [**1.5.8]** - 2025-04-02

### 🐛 Bug Fixes

- [gradle] updated gradle version by @german-blasco

## [**1.5.7]** - 2025-04-02

### 🐛 Bug Fixes

- [gradle] updated gradle version by @german-blasco

## [**1.5.5]** - 2025-04-01

### 🐛 Bug Fixes

- Privacy screen (#602) by @alframirezRenegade in [#602](https://github.com/MyRenegadeApp/rng-webapp/pull/602)

## [**1.5.4]** - 2025-04-01

### 🐛 Bug Fixes

- [crypto] not enough funds copies in [#642](https://github.com/MyRenegadeApp/rng-webapp/pull/642)

## [**1.5.3]** - 2025-04-01

### 🎉 Features

- **rng-1136:** Both otps in one screen striga kyc (#640) by @lena0099 in [#640](https://github.com/MyRenegadeApp/rng-webapp/pull/640)

### 🐛 Bug Fixes

- **one-transaction:** Fix negative rng one transaction preview (#636) by @serhiivashchenko333 in [#641](https://github.com/MyRenegadeApp/rng-webapp/pull/641)

## [**1.5.2]** - 2025-03-31

### 🐛 Bug Fixes

- [crypto] multiple crypto fixes in [#639](https://github.com/MyRenegadeApp/rng-webapp/pull/639)

## [**1.5.1]** - 2025-03-31

### 🐛 Bug Fixes

- [crypto] multiple crypto fixes

## [**1.5.0]** - 2025-03-28

### 🎉 Features

- [benefits] merged benefits branch into develop

## [**1.4.3]** - 2025-03-27

### 🐛 Bug Fixes

- **one-transaction:** Fix one transaction preview (#629) by @serhiivashchenko333

## [**1.4.0]** - 2025-03-26

### 🎉 Features

- [setting] change currency (#621) by @alframirezRenegade in [#621](https://github.com/MyRenegadeApp/rng-webapp/pull/621)

### 🐛 Bug Fixes

- Fix/transactions (#625)

* fix: [transactions] (wip)

* fix: [transactions] (wip)

* fix: [transactions] updated transactions page and fixed multiple bugs

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#625](https://github.com/MyRenegadeApp/rng-webapp/pull/625)
- **RNG-1098:** Fix copy button on preview one transaction (#623) by @serhiivashchenko333 in [#623](https://github.com/MyRenegadeApp/rng-webapp/pull/623)

## [**1.3.1]** - 2025-03-25

### 🐛 Bug Fixes

- **RNG-1099:** Change sepa transaction memo to bankingSenderName by @vashenko49

## [**1.3.0]** - 2025-03-25

### 🎉 Features

- **RNG-1066:** Onboarding screen for vault and crypto (#613) by @serhiivashchenko333 in [#613](https://github.com/MyRenegadeApp/rng-webapp/pull/613)

### 🧹 Chores

- [logs] removed some logs

## [**1.2.1]** - 2025-03-24

### 🐛 Bug Fixes

- [grafana] added grafana faro metrics

## [**1.2.0]** - 2025-03-24

### 🎉 Features

- [grafana] added grafana faro metrics
- [grafana] added grafana faro metrics

## [**1.1.5]** - 2025-03-24

### 🐛 Bug Fixes

- **RNG-1045:** Added a check for outboundLimitLeft when specifying the transaction amount (#614) by @serhiivashchenko333 in [#614](https://github.com/MyRenegadeApp/rng-webapp/pull/614)

## [**1.1.4]** - 2025-03-20

### 🐛 Bug Fixes

- Fixing transactionsForm error (#610) by @coronelcesar7 in [#610](https://github.com/MyRenegadeApp/rng-webapp/pull/610)

## [**1.1.2]** - 2025-03-19

### 🧹 Chores

- Updated accent pipeline

## [**1.1.0]** - 2025-03-19

### 🎉 Features

- [transaction-details] (wip) decoupling transaction details by @german-blasco
- Update FetchStrigaCards and StrigaCardsPage
- Improvements made to StrigaCardsPage functionality and layout
- Update StrigaCardsPage
- Add StrigaCard model with constructor and method to get transaction parameters
- GetCards function to use a for-loop for mapping and transaction retrieval
- Feat; update striga store and StrigaCardsPage
- Update StrigaCardAdapter
- Updated adapters
- Refactor transaction type from Paid category
- Refactor getCardStatus function: Replaced multiple if statements with a status map
- Refactor card status indicator logic
- Remove unnecessary comma
- (wip) advances in infinite scrolling
- [multiple-cards] added multiple cards support by @german-blasco
- (wip) Refactor transaction fetching to child component for better scroll handling
- (wip) Fix API call for transaction loading
- (wip) adapt transaction history using Striga adapter
- (wip) chante type in StrigaCard.adapter
- (wip) Add optional infinite scroll support with event bus
- Improve infinite scroll logic and reset initial state on component exit
- Update CardsPage component for redirection logic
- Add new button states for card status updates
- (wip) Improve visual layout and responsiveness
- (wip) Handle errors in pushToPin function and improve
- (wip) Add reactive state to manage placeholder visibility based on successful render
- (wip) apply visual adjustments
- (wip) add icon icon-user-octagon, .icon-expiry-date
- (wip) Refactor see pin component to improve styling and functionality
- (wip)  optimize PIN display logic and countdown timer
- (wip) Handle errors in updateCard by redirecting to /tabs/striga/cards
- (wip) update componente UpdateStrigaCardStratusMode.vue
- Clean code
- Feat; simplify card status options logic
- Add page reload functionality after status update
- Progress on the blocked card
- Crear vista StrigaCardsPage
- Progress on OrderConfirm view for Striga
- **all_cards_page:** Add all cards page (#334) by @lena0099 in [#334](https://github.com/MyRenegadeApp/rng-webapp/pull/334)
- **RNG-850:** Added ATM limit withdrawal (#486) by @lena0099 in [#486](https://github.com/MyRenegadeApp/rng-webapp/pull/486)
- **RNG-851:** Added web3card limit modal and Striga  card limit modal (#491) by @lena0099 in [#491](https://github.com/MyRenegadeApp/rng-webapp/pull/491)
- **RNG-856:** RNG-856 RNG-855 RNG-854 RNG-853 (#493) by @lena0099 in [#493](https://github.com/MyRenegadeApp/rng-webapp/pull/493)
- **crypto:** Added faders by @german-blasco
- **rewards:** Fix rewards list by @vashenko49
- **RNG-1074:** Settings page tests (#595) by @lena0099 in [#595](https://github.com/MyRenegadeApp/rng-webapp/pull/595)
- New badges (#594) by @coronelcesar7 in [#594](https://github.com/MyRenegadeApp/rng-webapp/pull/594)
- **inner_beneficiary:** Add inner striga beneficiary (#592) by @serhiivashchenko333 in [#592](https://github.com/MyRenegadeApp/rng-webapp/pull/592)
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [e2e] first e2e run on the pipeline
- [pipeline] modified version bumps and added version numbers to the pipeline

### 🐛 Bug Fixes

- Ensure balance is converted to a number in StrigaCardAdapter
- Refactored Striga adapters for enhanced data handling
- Prevent CVV render if card render fails
- Creating view for dispatched card
- Fix change view order striga card
- New messages and conditions
- Feat: improve Striga card sorting view layout
- Update OrderStrigaConfirm
- Filter out cards with DISPATCHED status
- Improve card component structure and loading logic
- Create VirtualPhysicalSwitcher.vue based on ibanSwitcher.vue
- Refine card order layout and styles
- Filter out "see-pin" action for virtual cards
- Improve balance display logic for card showcase
- **RNG-671:** Fix order physical or virtual card (#356) by @lena0099 in [#356](https://github.com/MyRenegadeApp/rng-webapp/pull/356)
- **RNG-678:** Fix Card section (#359) by @lena0099 in [#359](https://github.com/MyRenegadeApp/rng-webapp/pull/359)
- **RNG-682:** Fix Order striga card (#367) by @lena0099 in [#367](https://github.com/MyRenegadeApp/rng-webapp/pull/367)
- **RNG-683:** Fix Order physical striga card (#368) by @lena0099 in [#368](https://github.com/MyRenegadeApp/rng-webapp/pull/368)
- **RNG-678:** Fix preview cards (#370) by @lena0099 in [#370](https://github.com/MyRenegadeApp/rng-webapp/pull/370)
- **RNG-684:** Add toast message not enough funds (#373) by @lena0099 in [#373](https://github.com/MyRenegadeApp/rng-webapp/pull/373)
- **RNG-709:** Fix see card pin and 3ds flow and cards settings (#375) by @lena0099 in [#375](https://github.com/MyRenegadeApp/rng-webapp/pull/375)
- **RNG-681:** Fix cards management (#395) by @lena0099 in [#395](https://github.com/MyRenegadeApp/rng-webapp/pull/395)
- **RNG-765:** Fixed striga cards tab (#411) by @lena0099 in [#411](https://github.com/MyRenegadeApp/rng-webapp/pull/411)
- **RNG-773:** Remove invoke tour (#434) by @lena0099 in [#434](https://github.com/MyRenegadeApp/rng-webapp/pull/434)
- **RNG-770:** Fix zypto order card and modal height (#432) by @lena0099 in [#432](https://github.com/MyRenegadeApp/rng-webapp/pull/432)
- **cards:** Merge with develop
- Fixed the dinamic inyected variable to the german stake translation (#593)

Co-authored-by: Alfredo Ramirez <alframirezg@gmail.com> by @alframirezRenegade in [#593](https://github.com/MyRenegadeApp/rng-webapp/pull/593)
- [vault] wagmi RPC defaults are now overwritten as it always called to the default RPC at least once
- [vault] wagmi RPC defaults are now overwritten as it always called to the default RPC at least once

### 🧹 Chores

- **merge:** Merged dev branch by @german-blasco
- **merge:** Merged icons by @german-blasco
- **cards:** Updated branch by @german-blasco
- **cards:** Updated to KY and updated icons by @german-blasco

## [**1.0.3]** - 2025-03-06

### 🐛 Bug Fixes

- **RNG-1058:** See all button if 3 or more transactions, added padding to main actions (#575) by @lena0099 in [#575](https://github.com/MyRenegadeApp/rng-webapp/pull/575)
- **financial_dashboard:** Fixed text spaces (#573) by @lena0099 in [#573](https://github.com/MyRenegadeApp/rng-webapp/pull/573)

## [**1.0.2]** - 2025-03-06

### 🐛 Bug Fixes

- **RNG-843:** Unified eur usd in the Cards tab (#578) by @lena0099 in [#578](https://github.com/MyRenegadeApp/rng-webapp/pull/578)
- **RNG-1047:** Fixed modal error toast (#577) by @lena0099 in [#577](https://github.com/MyRenegadeApp/rng-webapp/pull/577)
- **RNG-1084:** Fixed button margin (#576) by @lena0099 in [#576](https://github.com/MyRenegadeApp/rng-webapp/pull/576)

## [**1.0.1]** - 2025-03-06

### 🐛 Bug Fixes

- **RNG-1062:** Fixed nav menu in only mobile mode (#572) by @lena0099 in [#572](https://github.com/MyRenegadeApp/rng-webapp/pull/572)
- **striga:** Fix striga transaction sorting (#589) by @lena0099 in [#589](https://github.com/MyRenegadeApp/rng-webapp/pull/589)
- **RNG-717:** Fix desktop nav menu (#584) by @lena0099 in [#584](https://github.com/MyRenegadeApp/rng-webapp/pull/584)

## [**1.0.0]** - 2025-03-06

### 🎉 Features

- Feat!(swap): added vue query to home page by @german-blasco
- **swap:** Added vue query to home page by @german-blasco
- **crypto:** Added vue query to crypto page by @german-blasco
- **crypto:** Added faders by @german-blasco

### 🐛 Bug Fixes

- **RNG-1075:** Fixed add beneficiary form (#565) by @lena0099 in [#565](https://github.com/MyRenegadeApp/rng-webapp/pull/565)
- **striga:** Disabled buy USDT (#574) by @serhiivashchenko333 in [#574](https://github.com/MyRenegadeApp/rng-webapp/pull/574)
- **swap:** Fixed swap error modal overflow and state reset by @german-blasco
- **striga:** Fix main rewards page (#579) by @serhiivashchenko333 in [#579](https://github.com/MyRenegadeApp/rng-webapp/pull/579)

## [**0.2.9]** - 2025-02-28

### 🎉 Features

- **RNG-951:** Create universal transaction preview and adaptor to striga and zypto and vault (#507) by @serhiivashchenko333 in [#507](https://github.com/MyRenegadeApp/rng-webapp/pull/507)
- **RNG-1004:** Update transactions list crypto environment (#535) by @serhiivashchenko333 in [#535](https://github.com/MyRenegadeApp/rng-webapp/pull/535)
- **RNG-674:** Add new PIN code attempts flow (#524) by @serhiivashchenko333 in [#524](https://github.com/MyRenegadeApp/rng-webapp/pull/524)
- **hosted-cards:** Hosted cards prod variables set up by @german-blasco
- **hosted-cards:** Hosted cards prod variables set up by @german-blasco
- **RNG-1059:** Fixed missed icons (#550) by @lena0099 in [#550](https://github.com/MyRenegadeApp/rng-webapp/pull/550)

### 🏗️ Build System

- **prod:** 0.2.7 by @german-blasco
- **prod:** 0.2.7 by @german-blasco

### 🐛 Bug Fixes

- **zypto:** Updated zypto forms by @german-blasco
- **RNG-750:** Fix locates and aligned “add new beneficiary icon” (#544) by @serhiivashchenko333 in [#544](https://github.com/MyRenegadeApp/rng-webapp/pull/544)
- **RNG-980:** Add router.replace to cards guard (#546) by @serhiivashchenko333 in [#546](https://github.com/MyRenegadeApp/rng-webapp/pull/546)
- **swap:** Fixed icon and swap debouncers (#552) by @german-blasco in [#552](https://github.com/MyRenegadeApp/rng-webapp/pull/552)
- **RNG-1061:** Added back button (#558) by @lena0099 in [#558](https://github.com/MyRenegadeApp/rng-webapp/pull/558)
- **RNG-722:** Fixed RNG-722 RNG-736 RNG-735 (#553) by @lena0099 in [#553](https://github.com/MyRenegadeApp/rng-webapp/pull/553)
- **RNG-1076:** Fix RNG-1076 and RNG-1078 (#563) by @serhiivashchenko333 in [#563](https://github.com/MyRenegadeApp/rng-webapp/pull/563)
- **RNG-823:** Add button next to main benefit page (#562) by @serhiivashchenko333 in [#562](https://github.com/MyRenegadeApp/rng-webapp/pull/562)
- **hosted-cards:** Fixed interceptor issues by @german-blasco
- **signup:** Migrated signup axios errors to Ky by @german-blasco
- **KYC:** Add toast error to start kyc tier 2 (#568) by @serhiivashchenko333 in [#568](https://github.com/MyRenegadeApp/rng-webapp/pull/568)
- **signup:** Migrated signup axios errors to Ky by @german-blasco
- **RNG-1063:** Removed setting button (#566) by @lena0099 in [#566](https://github.com/MyRenegadeApp/rng-webapp/pull/566)
- **RNG-737:** Fixed see All button (#567) by @lena0099 in [#567](https://github.com/MyRenegadeApp/rng-webapp/pull/567)

### 🧹 Chores

- **hosted-cards:** Hosted cards are now displayed on a popover by @german-blasco

## [**0.2.8]** - 2025-02-26

### ⏪ Reverts

- **pipelines:** Restored pipeline changes by @german-blasco

### ♻️ Refactor

- **forms:** Merged migration to formkit by @german-blasco

### 🎉 Features

- **RNG-741:** Refactor setting pages (#462) by @serhiivashchenko333 in [#462](https://github.com/MyRenegadeApp/rng-webapp/pull/462)
- **RNG-611:** Add new sign up flow (#468) by @lena0099 in [#468](https://github.com/MyRenegadeApp/rng-webapp/pull/468)
- **RNG-738:** Desktop version my squad tile (#473) by @serhiivashchenko333 in [#473](https://github.com/MyRenegadeApp/rng-webapp/pull/473)
- **RNG-981:** Fix styles (#496) by @lena0099 in [#496](https://github.com/MyRenegadeApp/rng-webapp/pull/496)
- **RNG-946:** Add alert for high spending (#499) by @lena0099 in [#499](https://github.com/MyRenegadeApp/rng-webapp/pull/499)
- **RNG-1001:** Add report modal to transactions page and fix height transfer modal (#504) by @lena0099 in [#505](https://github.com/MyRenegadeApp/rng-webapp/pull/505)
- Feat/stakingAutoRenove (#503)

Co-authored-by: Alfredo Ramirez <alframirezg@gmail.com> by @alframirezRenegade in [#506](https://github.com/MyRenegadeApp/rng-webapp/pull/506)
- **RNG-951:** Create universal transaction preview and adaptor to striga (#497) by @serhiivashchenko333 in [#497](https://github.com/MyRenegadeApp/rng-webapp/pull/497)
- **forms:** Migrated login form by @german-blasco
- **forms:** Migrated change password form by @german-blasco
- **forms:** Migrated register basic info by @german-blasco
- **forms:** Migrated register password flow by @german-blasco
- **forms:** Migrated select language flow by @german-blasco
- **forms:** Whole register and select language by @german-blasco
- **forms:** Whole striga flow refactored by @german-blasco
- **forms:** Migrated striga mfa by @german-blasco
- **forms:** Migrated base token selector by @german-blasco
- **forms:** Migrated base token selector by @german-blasco
- **forms:** Migrated some transfer forms by @german-blasco
- **forms:** Migrated some transfer forms by @german-blasco
- **forms:** Migrated AccessCode.page.vue forms by @german-blasco
- **forms:** Migrated wallerconnectpage forms by @german-blasco
- **forms:** Migrated change password forms by @german-blasco
- **forms:** Migrated multiple forms by @german-blasco
- **forms:** Migrated report forms by @german-blasco
- **forms:** Migrated lang forms by @german-blasco
- **forms:** Migrated multiple forms by @german-blasco
- **forms:** Migrated multiple forms by @german-blasco
- **RNG-1011_RNG-1022:** Add desktop mode to financial dashboard. from RNG-1011 to RNG-1022 tasks (#518) by @lena0099 in [#518](https://github.com/MyRenegadeApp/rng-webapp/pull/518)
- **RNG-1005:** Add report modal to zypto transaction (#513) by @lena0099 in [#513](https://github.com/MyRenegadeApp/rng-webapp/pull/513)

### 🏗️ Build System

- **prod:** 0.2.7 by @german-blasco
- **prod:** 0.2.7 by @german-blasco

### 🐛 Bug Fixes

- **sign_up:** Fix endpoints without auth (#452) by @serhiivashchenko333 in [#452](https://github.com/MyRenegadeApp/rng-webapp/pull/452)
- **RNG-846:** Fix sign up (#463) by @serhiivashchenko333 in [#463](https://github.com/MyRenegadeApp/rng-webapp/pull/463)
- **financial_dashboard_categories:** Fix y scroll for categories (#471) by @lena0099 in [#471](https://github.com/MyRenegadeApp/rng-webapp/pull/471)
- **RNG-714:** Fix RNG-714 and RNG-718 and RNG-716 and RNG-715 and RNG-691 (#451) by @lena0099 in [#451](https://github.com/MyRenegadeApp/rng-webapp/pull/451)
- **RNG-720:** Fixed aligned and KYC message (#478) by @lena0099 in [#478](https://github.com/MyRenegadeApp/rng-webapp/pull/478)
- **RNG-772:** Fix zypto homepage (#479) by @serhiivashchenko333 in [#479](https://github.com/MyRenegadeApp/rng-webapp/pull/479)
- **RNG-739:** Fix desktop cards (#480) by @serhiivashchenko333 in [#480](https://github.com/MyRenegadeApp/rng-webapp/pull/480)
- **fix_form_layout:** Fix form layout (#488) by @serhiivashchenko333 in [#488](https://github.com/MyRenegadeApp/rng-webapp/pull/488)
- Fix transaction highlights limit 2 lines (#487) by @lena0099 in [#487](https://github.com/MyRenegadeApp/rng-webapp/pull/487)
- Guided tours are now triggered only if the user is still on the same page (#495) by @german-blasco in [#495](https://github.com/MyRenegadeApp/rng-webapp/pull/495)
- Added exception to refresh token in sentry by @german-blasco
- Fix form page layout (#498) by @serhiivashchenko333 in [#498](https://github.com/MyRenegadeApp/rng-webapp/pull/498)
- **RNG-707:** Fix Biometrics permissions if clicked not now (#501) by @lena0099 in [#501](https://github.com/MyRenegadeApp/rng-webapp/pull/501)
- **hosted-cards:** Fixed the MFA textbox by @german-blasco
- **striga:** Fix kyc striga show correct phone number by @vashenko49
- **hosted-cards:** Fixed the MFA textbox by @german-blasco
- **RNG-990:** Fix distance between the buttons for small and desktop (#520) by @lena0099 in [#520](https://github.com/MyRenegadeApp/rng-webapp/pull/520)
- **striga:** Remove transaction duplicate in lists (#517) by @serhiivashchenko333 in [#517](https://github.com/MyRenegadeApp/rng-webapp/pull/517)
- **guards:** Fixed next method being called multiple times, creating some weird side effects by @german-blasco
- **hosted-cards:** Fixed hosted cards auth by @german-blasco
- **RNG-1016:** Fix formkit date picker (#525) by @lena0099 in [#525](https://github.com/MyRenegadeApp/rng-webapp/pull/525)
- **RNG-1009:** Fix private key (#523) by @lena0099 in [#523](https://github.com/MyRenegadeApp/rng-webapp/pull/523)
- **external-transfers:** Added loading states on otp screen by @german-blasco
- **external-transfers:** Added loading states on otp screen by @german-blasco

### 🔄 CI

- Setting up tags by @german-blasco
- Setting up tags by @german-blasco
- Setting up release branch by @german-blasco
- Setting up release branch by @german-blasco
- Setting up release branch by @german-blasco
- Fixing up version number fetch by @german-blasco
- Fixing up version number fetch by @german-blasco
- Fixing up version number fetch by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Revert ionic update by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Fixing obtainium deployments by @german-blasco
- Adding ios by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Aligning apk by @german-blasco
- Added ios base folders by @german-blasco
- Added ios base folders by @german-blasco
- Added ios base folders by @german-blasco
- Added ios base folders by @german-blasco
- Added ios base folders by @german-blasco
- First ios test by @german-blasco
- First ios test by @german-blasco
- First ios test by @german-blasco
- Check available ios runners by @german-blasco
- Check available ios runners by @german-blasco
- Check available ios runners by @german-blasco
- Downgrade attempt to ios 18.1 by @german-blasco
- Split archive.plist by environments by @german-blasco
- Deployment test by @german-blasco
- Deployment test by @german-blasco
- Deployment test by @german-blasco
- Deployment test by @german-blasco
- Deployment test by @german-blasco
- Ios deployment test by @german-blasco
- Ios encryption info by @german-blasco
- Artifacts cleanup and new policies by @german-blasco
- Artifacts cleanup and new policies by @german-blasco
- Artifacts cleanup and new policies by @german-blasco
- Artifacts purge by @german-blasco
- **version-number:** Added version number to the pipelines for a better tracking of the deployment branch by @german-blasco
- **icons:** Refactored font icon generation by @german-blasco
- **icons:** Refactored font icon generation by @german-blasco
- **icons:** Refactored font icon generation by @german-blasco
- **e2e-login:** [wip] added e2e tests for login flow by @german-blasco
- **icons:** Fixed icon generation execution by @german-blasco in [#521](https://github.com/MyRenegadeApp/rng-webapp/pull/521)
- **cypress:** Added select language tests by @german-blasco
- **cypress:** Added select language tests by @german-blasco
- **cypress:** Added select language tests by @german-blasco
- **cypress:** Added select language tests by @german-blasco
- **cypress:** [wip] added login tests by @german-blasco
- **cypress:** [wip] added login tests by @german-blasco
- **cypress:** [wip] added login tests by @german-blasco
- **cypress:** [wip] added register tests by @german-blasco
- **cypress:** [wip] added register tests by @german-blasco
- **cypress:** [wip] added forgot-password tests by @german-blasco

### 🧹 Chores

- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Updated gitignore by @german-blasco
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Updated TAG generation by @german-blasco
- (wip) migrating to formkit by @german-blasco
- **ci:** Removed artifacts cleanup as no needed anymore by @german-blasco
- **ci:** Ios deployments excluded from main branch by @german-blasco

## [**0.2.4]** - 2025-01-27

### ♻️ Refactor

- [ky] refactored auth module to Ky by @german-blasco
- [ky] refactored ankr module to Ky by @german-blasco
- Refactor: [ky] refactored beneficiary
 module to Ky by @german-blasco
- [ky] refactored tokenPrices.ts module to Ky by @german-blasco
- [ky] refactored currencyRates.api.ts module to Ky by @german-blasco
- [ky] refactored intergiroApis.ts module to Ky by @german-blasco
- [ky] refactored partners.api.tsmodule to Ky by @german-blasco
- [ky] refactored partners.api.ts module to Ky by @german-blasco
- [ky] refactored rewards.ts module to Ky by @german-blasco
- [ky] refactored hosted cards module to Ky by @german-blasco
- [ky] refactored striga modules to Ky by @german-blasco
- [ky] refactored subscriptions modules to Ky by @german-blasco
- [ky] refactored subscriptions modules to Ky by @german-blasco
- [ky] refactored users modules to Ky by @german-blasco
- [ky] refactored web3auth modules to Ky by @german-blasco
- [ky] refactored zypto modules to Ky by @german-blasco
- [ky] refactored other modules to Ky by @german-blasco
- [ky] first Ky working implementation by @german-blasco
- [ky] first Ky working implementation by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing composite actions by @german-blasco
- [pipelines] testing artifacts by @german-blasco
- [pipelines] testing artifacts by @german-blasco
- [pipelines] testing artifacts by @german-blasco
- [pipelines] testing artifacts by @german-blasco
- [pipelines] testing android build by @german-blasco
- [pipelines] testing pnpm cache by @german-blasco
- [pipelines] testing pnpm cache by @german-blasco
- [pipelines] testing pnpm cache by @german-blasco
- [pipelines] testing aab sign by @german-blasco
- [pipelines] testing keystore recover by @german-blasco
- [pipelines] testing aab sign by @german-blasco
- [pipelines] testing aab sign by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing gradle by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing play store deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco
- [pipelines] testing obtainium deployment by @german-blasco

### 🎉 Features

- [docs] added documentation to the project by @german-blasco
- [docs] added documentation to the project by @german-blasco
- **rewards:** Add text clamp to movement info by @vashenko49
- **web3cards:** Add text clamp to movement info by @vashenko49

### 🐛 Bug Fixes

- **RNG-813:** Fix vault transaction preview list (#437) by @lena0099 in [#437](https://github.com/MyRenegadeApp/rng-webapp/pull/437)
- **RNG-766:** Add capacitor security page (#433) by @lena0099 in [#433](https://github.com/MyRenegadeApp/rng-webapp/pull/433)
- [swap] fixed swap route calculation issues by @german-blasco
- [home] fixed homepage dev by @german-blasco
- **notification:** Fix register push notification token (#448) by @serhiivashchenko333 in [#448](https://github.com/MyRenegadeApp/rng-webapp/pull/448)
- **RNG-841:** Fix transfer modal (#447) by @lena0099 in [#447](https://github.com/MyRenegadeApp/rng-webapp/pull/447)
- **RNG-840_839:** Fixed modal and iban (#444) by @lena0099 in [#444](https://github.com/MyRenegadeApp/rng-webapp/pull/444)

## [**0.2.6]** - 2025-02-19

### ♻️ Refactor

- [walletconnect] now to get browserProvider you use an action instead of a getter by @german-blasco
- [dynamic-destination-routes] migrated from useStorage to pinia stores by @german-blasco
- [dynamic-destination-routes] migrated from useStorage to pinia stores by @german-blasco
- (transfer) refactored transfer flow from crypto amount to FIAT amount by @german-blasco
- [i18n] migrated translations to JSON to gain compatibility with localization tools by @german-blasco

### 🎉 Features

- [tabs] created tabs design by @german-blasco
- [devices] created android and ios version by @german-blasco
- [cards] create card holder flow by @german-blasco
- [card-holder] added finished card holder UIs, otp and set pin (wip) by @german-blasco
- [getCardHolder] check customer has cards(wip) by @coronelcesar7
- [set-pin] added set pin flow (UI) by @german-blasco
- [sing-up card-holder]funtion to get card(wip) by @coronelcesar7
- [see-pin] added see pin flow (wip) by @coronelcesar7
- [OrderPhysicalCard] Physycal card order (wip) by @coronelcesar7
- [walletconnect] UI for connect wallets (wip) by @coronelcesar7
- [walletconnect] added logos and border (wip) by @coronelcesar7
- [walletconnect] added breadcrumbs comp (wip) by @coronelcesar7
- [walletconnect] added arrow icon (wip) by @coronelcesar7
- [cards] create card holder flow by @german-blasco
- [cards] create card holder flow routing and button loading state by @german-blasco
- [cards] kyc status logic by @german-blasco
- [order-card] fixed PR comments by @german-blasco
- [kyc-flow] added action required logic for KYC rejected by @german-blasco
- [walletconnect] added qr screen (wip) by @german-blasco
- [walletconnect] added qr screen by @german-blasco
- [get-uri]create qrcode with uri-walletconnec by @coronelcesar7 in [#4](https://github.com/MyRenegadeApp/rng-webapp/pull/4)
- [get-balances]testing getbalance funtions(wip) by @coronelcesar7
- [coin-selector] wallet connect and token balance logic by @german-blasco
- [coin-selector] wallet connect and token balance logic by @german-blasco
- [coin-selector] coin-selector screen (wip) by @german-blasco
- [Confirm-order] Confirm card order UI (wip) by @coronelcesar7
- [walletconnect] added select token logic, added main chains, native tokens, third party tokens with their contract addresses, ANKR implementation and more (#9) by @german-blasco in [#9](https://github.com/MyRenegadeApp/rng-webapp/pull/9)
- [OrderOnTheWay] OrderOnTheWay UI by @coronelcesar7
- [cards] if user doesnt have a card, it gets redirected to the order flow by @german-blasco
- [set/see-pin] added change and see pin logic by @coronelcesar7
- [transfer-tokens] transfer Tokens Test (wip) by @coronelcesar7
- [payment] fixed warnings for deployment by @german-blasco
- [deployment] deployment set up by @german-blasco
- [android-auth] added logic to get and refresh the android token by @german-blasco
- [home] added home page by @german-blasco
- Feat error on codeimput by @coronelcesar7
- [history] change the way it history loaded by @coronelcesar7
- [transaction-info] logic to see transaction by @coronelcesar7
- [otp] handling paste events by @german-blasco
- [paste-code] paste code even with text by @german-blasco
- Corection some errors by @coronelcesar7
- [ios-auth] ios token fetch by @german-blasco
- [ios-auth] ios token fetch by @german-blasco
- [ios-auth] ios token fetch by @german-blasco
- [ios-auth] ios token fetch by @german-blasco
- [beta-chip] all headers are now marked as beta by @german-blasco
- [native-settings] added native redirect to app settings by @german-blasco
- [confirm-order] added error modals (dialogs) on the payment action by @german-blasco
- [placeholders] placeholders for select token screen (wip) by @german-blasco
- (ios-guard) added a native guard to dismiss the transfer modal natively by @german-blasco
- (ios-guard) added a native guard to dismiss the transfer modal natively by @german-blasco
- (placeholders) added placeholders to cards page by @german-blasco
- (placeholders) added placeholders to cards page by @german-blasco
- (cards) added block modal by @german-blasco
- (cards) added block modal by @german-blasco
- (confirm/order) added change address flow by @german-blasco
- (payment) check if card paid or not by @german-blasco
- (actions) disabled gitub actions by @german-blasco
- (actions) disabled gitub actions by @german-blasco
- (cloudflare) cloudflare pipeline by @german-blasco
- (coverage) first coverage setting by @german-blasco
- (pipelines) separated build and push by @german-blasco
- (pipelines) separated by stages by @german-blasco
- (pipelines) separated by stages by @german-blasco
- (pipelines) separated by stages by @german-blasco
- (pipelines) separated by stages by @german-blasco
- (pipelines) separated by stages by @german-blasco
- (pipelines) added tests by @german-blasco
- (pipelines) test failed test by @german-blasco
- (pipelines) test success test by @german-blasco
- [husky] added husky on pre commit by @german-blasco
- [husky] added prettier and linter by @german-blasco
- [husky] added prettier and linter by @german-blasco
- [husky] added prettier and linter by @german-blasco
- [pipelines] added env variables injection by @german-blasco
- [ordercard-screen] texts modified by @coronelcesar7
- Feat [unit-tests] unit tests from pinia stores by @coronelcesar7
- [added-conditional] conditional on top up text by @coronelcesar7
- Feat [tpp up] top up success dialog by @coronelcesar7
- [top-up] variable modification isIOSPlatform by @coronelcesar7
- [top-up] modal variable correction by @coronelcesar7
- [models-tests] unit tests for models by @coronelcesar7
- Feat [cardholder-forms] unit tests for cardholder forms by @coronelcesar7
- Feat [unit-tests] unit tests for card views by @coronelcesar7
- Feat [unit-test]: unit tests for general views by @coronelcesar7
- Feat [unit-tests]: unit tests for walletconnect view and transactions views by @coronelcesar7
- Feat [unit-tests]: WalletSwitcher and homepage unit tests by @coronelcesar7
- Feat [unit-tests]: unit tests by @coronelcesar7 in [#75](https://github.com/MyRenegadeApp/rng-webapp/pull/75)
- Feat [unit-tests] unit test for otppage by @coronelcesar7
- [auto-fill] (wip) added auto-fill for create card holder flow by @german-blasco
- Feat [auto-fill]: bug fixing about form validate by @coronelcesar7
- Feat [bug-fixing] id expedition date → id issue date → low
proof of Id → header should change to the selected document by @coronelcesar7
- [kyc-reject-reason] (wip) added more kyc errors by @german-blasco
- Feat [text-rejected] add text rejected reason by @coronelcesar7
- [wagmi] (wip) added wagmi library for better reactivity by @german-blasco
- [wagmi] (wip) added wagmi to connect wallet and wallet switcher by @german-blasco
- [wagmi] (wip) migrated walletconnect guard by @german-blasco
- [wagmi] (wip) migrated home to wagmi by @german-blasco
- [wagmi] (wip) unfinished migration changes by @german-blasco
- [wagmi] zypto migration changes by @german-blasco
- Feat [switcher]: add switcher between intergiro and zypto on HomePage by @coronelcesar7
- Feat [switcher]: add switcher on initial OrderPhysicalCard page by @coronelcesar7 in [#85](https://github.com/MyRenegadeApp/rng-webapp/pull/85)
- Feat [switcher]: add switcher on the Activate card page by @coronelcesar7
- Feat [switcher]: adding switcher on kyc StatusPage by @coronelcesar7
- Feat [ibanSwitcher]: change switcher for iban switcher and add popover and backdrop by @coronelcesar7
- Feat [unit tests] add switcher test and fixing OrderOnTheWay test by @coronelcesar7
- [RNG-456] (wip) web3auth login by @german-blasco
- [wallet] (wip) adding web3auth login by @german-blasco
- [wallet] (wip) adding web3auth login by @german-blasco
- Feat [unit tests]: add unit tests for popOver popOverWithSwitcher and ibanSwitcher by @coronelcesar7
- Feat [unit test]: unit tests for ibanSwitcher by @coronelcesar7
- [RNG-456] added web3auth login with wagmi by @german-blasco
- [RNG-456] added web3auth login with wagmi by @german-blasco
- [RNG-456] added web3auth login with wagmi (tests0 by @german-blasco
- [RNG-515] added network switcher by @german-blasco
- [RNG-458] added reactived network switcher by @german-blasco
- [RNG-457] added chain ammount, address, action buttons and small fixes by @german-blasco
- [RNG-457] added chain ammount, address, action buttons and small fixes by @german-blasco
- [RNG-459] added user's assets desktop and mobile by @german-blasco
- [RNG-461] added graphs by @german-blasco
- [RNG-461] added component switcher by @german-blasco
- [RNG-461] added component switcher by @german-blasco
- [RNG-461] typescales by @german-blasco
- [asset-page] added haptic feedback and component reorganization by @german-blasco
- [asset-page] added graphic and small enhancements by @german-blasco
- Feat/ReveivePage by @alframirezRenegade
- [RNG-454] conflict resolved by @german-blasco
- [asset-page] added actions and finished graph logic by @german-blasco
- [asset-page] added more graph interactions, reactive balance and price, animations, mobile fixes... by @german-blasco
- Feat [switcher]: adding switcher on kyc timeline by @coronelcesar7
- [switcher] changed ios native function behaviour by @german-blasco
- Feat[bug fixing]: correct errors on popover text and fixing scrolling bug by @coronelcesar7
- **vueform:** Add vueform by @vashenko49
- [send-page] added send form UI, transfer logic and more fixes by @german-blasco
- Feat [rewards progress bar]: progress bar animation and rewards transaction mockup by @coronelcesar7
- Feat [transtactions]: adding endpoint and adapter for transtactionsrewards by @coronelcesar7
- Feat [TransactionHistoryPage] page for all TransactionHistory and api to get rngamount by @coronelcesar7
- Feat [rewards]: new api for intergiro transtactios, translations on ui by @coronelcesar7 in [#99](https://github.com/MyRenegadeApp/rng-webapp/pull/99)
- Feat[transactions details]: test transactions details by @coronelcesar7
- Feat [transactionDetailsAdapter]: adding adapter for transaction Details by @coronelcesar7
- Feat [apis]: add apis from intergiro and rewards caps by @coronelcesar7
- Feat [apis]: add apis from intergiro and rewards caps by @coronelcesar7
- Feat [animation]: animattion on progress bar for tier with nocap by @coronelcesar7
- Feat[fixes] fixes on unit tests for MovementInfo and TransactionInfoPage by @coronelcesar7
- Add Carbon img badge by @coronelcesar7
- Feat [delete-vite-timestamp]: delete vite confi timestamp by @coronelcesar7
- Feat [fixing]: fixing decimals bugs on rewardspage and adding green color for mcc code (#116) by @coronelcesar7 in [#116](https://github.com/MyRenegadeApp/rng-webapp/pull/116)
- Feat [fix goback method]: fixing the conditional to goback method by @coronelcesar7
- Feat [fixing]: user.store and rewards variables text (#125) by @coronelcesar7 in [#125](https://github.com/MyRenegadeApp/rng-webapp/pull/125)
- Feat [goback] add go back method to backbutton (#127) by @coronelcesar7 in [#127](https://github.com/MyRenegadeApp/rng-webapp/pull/127)
- **web3auth:** Try fix web3auth by @vashenko49
- **web3auth:** Fix test by @vashenko49
- Configure .gitattributes to handle text and binary files
- [testnets] added testnets by @german-blasco
- [env-switcher] added env switcher scripts by @german-blasco
- [decoupled-cards] (wip) decoupling cards UI from zypto logic by @german-blasco
- [decoupled-cards] (wip) decoupling cards UI from zypto logic by @german-blasco
- [layouts] added safe areas to layouts by @german-blasco
- [cards] moved see all to a slot by @german-blasco
- [gitignore] package-lock tracking removal by @german-blasco
- [transaction-history] decoupled full transaction history logic by @german-blasco
- [transaction-details] (wip) decoupling transaction details by @german-blasco
- [transaction-details] decoupled transaction details and updated rewards by @german-blasco
- [zypto-decouple] decoupled OTP, see pin, get pin, added numpad disabled status and more by @german-blasco
- [rewards] updated rewards by @german-blasco
- [form-layout] added form layout by @german-blasco
- [guided-tour] added a guided tour engine, updated the guided tour (#184) by @german-blasco in [#184](https://github.com/MyRenegadeApp/rng-webapp/pull/184)
- [ios] (wip) adding ios build
- Changes on rewards ui by @coronelcesar7
- [ios] added ios build
- **select-network:** Add new select network by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- [deeplinks] (wip) adding deeplinks support to iOS
- [deeplinks] (wip) adding deeplinks support to iOS
- [deeplinks] (wip) adding deeplinks support to iOS
- [deeplinks] (wip) adding deeplinks support to iOS (#196) by @german-blasco in [#196](https://github.com/MyRenegadeApp/rng-webapp/pull/196)
- Feat/deeplinks (#197)

* feat: [deeplinks] (wip) adding deeplinks support to iOS

* feat: [deeplinks] (wip) adding deeplinks support to iOS

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#197](https://github.com/MyRenegadeApp/rng-webapp/pull/197)
- Feat[infinite-scroll] add infinite scroll on rewardsTransactionsHistory by @coronelcesar7
- Fix the funtion name by @coronelcesar7
- **select-network:** Fixed feedbacks by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- **select-network:** Fixed feedbacks by @lena0099
- RewardsTransactionsHistory count by @coronelcesar7
- Minus margin bottom by @coronelcesar7
- [deeplinks] (wip) adding deeplinks support to iOS
- [deeplinks] (wip) adding deeplinks support to android
- Newinfinitescroll by @coronelcesar7
- Fixing seeall rewardsTransactionsHistory by @coronelcesar7
- Sentry configuration by @coronelcesar7
- Urls and configuration for dev and prod by @coronelcesar7
- Fixing eur format on rewards page (#216) by @coronelcesar7 in [#216](https://github.com/MyRenegadeApp/rng-webapp/pull/216)
- Fixing rewards by @coronelcesar7
- [deeplinks] ios deeplinks (#205) by @german-blasco in [#205](https://github.com/MyRenegadeApp/rng-webapp/pull/205)
- **auth:** Add log in page by @vashenko49
- **auth:** Replace dialog modal by @vashenko49
- **auth:** Add forgot password by @vashenko49
- **auth:** Merge with develop by @vashenko49
- **auth:** Fix header by @vashenko49
- **auth:** Add sign up by @vashenko49
- **auth:** Add terms and conditions, privacy policy by @vashenko49
- **striga:** Beta onboard by @vashenko49
- **striga:** Done tier 1 and tier 2 kyc flow by @vashenko49
- **striga:** Added demo home page, settings, kyc tier 2 page by @vashenko49
- **striga:** Added demo transactions page by @vashenko49
- **striga:** Add demo transfer by @vashenko49
- **striga:** Add demo transfer by @vashenko49
- Feat [striga deploy]: change github paylance settings by @coronelcesar7
- **striga:** Fix test by @vashenko49
- **striga:** Update github actions by @vashenko49
- **striga:** Update settings page by @vashenko49
- **striga:** Add page outside sepa and edit user data by @vashenko49
- **striga:** Clear style by @vashenko49
- **striga:** Clear style by @vashenko49
- **striga:** Clear style by @vashenko49
- **striga:** Clear style by @vashenko49
- **striga:** Fix icons by @vashenko49
- **striga:** Fix icons by @vashenko49
- **striga:** Fix icons by @vashenko49
- **striga:** Fix setting button by @vashenko49
- **striga:** Add i18n for striga by @vashenko49
- **striga:** Fix i18n for en and add de by @vashenko49
- **striga:** Fix i18n for en and add de by @vashenko49
- **striga:** Fix load home page by @vashenko49
- **striga:** Fix transfer funds pages by @vashenko49
- **striga:** Fix merge with dev by @vashenko49
- **striga:** Fix translation by @vashenko49
- **striga:** Fix onboard by @vashenko49
- **striga:** Fix onboard by @vashenko49
- **striga:** Done swap by @vashenko49
- [striga-wallet-home] added striga homescreen, asset details, select token and more refactors by @german-blasco
- [striga-wallet-transactions] (wip) adding transaction history by @german-blasco
- **swap:** Connect swap to wallet page by @vashenko49
- **swap:** Fix guard for buy and sell crypto by @vashenko49
- [transactions] (wip) modeling data by @german-blasco
- [automations] added a script to easily switch environments by @german-blasco
- [transaction-history]: (wip) by @german-blasco
- **swap:** Fixed feedback from designer by @vashenko49
- **swap:** Clear code by @vashenko49
- **swap:** Add i18n to wrapperSellAndBuyCrypto by @vashenko49
- Feat [striga-whitelist] AddBeneficiary form by @coronelcesar7
- Feat [AddBeneficiary] forms validators, API and info text by @coronelcesar7
- Feat change vite config and unauthorizedRetry by @coronelcesar7
- Feat [fixings] vite config change by @coronelcesar7
- Feat [sendTransaction]: steps for externalTransactions by @coronelcesar7
- Feat [] by @coronelcesar7
- Feat [transaction]: comfirm transaction by @coronelcesar7
- Success popups and loading spinners by @coronelcesar7
- Change name to the formatAdressString funtion by @coronelcesar7
- [receive]: added receive flow by @german-blasco
- **swap:** Merge with destination branch by @vashenko49
- **swap:** Fix adjustInputWidth by @vashenko49
- **swap:** Fix transaction and crypto input by @vashenko49
- [transaction-history] added infinite scrolling on transaction history by @german-blasco
- [transactions] fixed merge conflicts and synced with dev branch by @german-blasco
- **swap:** Get rid of the component in wrapper buy sell crypto by @vashenko49
- **striga:** Fix before enter for crypto page by @vashenko49
- **striga:** Add error modal to re enter basic address by @vashenko49
- **striga:** Add update phone during striga onboard by @vashenko49
- **striga:** Add update phone during striga onboard by @vashenko49
- **auth:** Combine auth and striga by @vashenko49
- **auth:** Fix step by @vashenko49
- **auth:** Fix axios interceptors by @vashenko49
- **auth:** Fix axios interceptors and add new flow by @vashenko49
- **auth:** Fix axios interceptors by @vashenko49
- **striga:** Fix striga change country by @vashenko49
- Striga settings by @coronelcesar7
- Add class on changePassword page by @coronelcesar7
- **striga:** Fix auth by @vashenko49
- Fixing minors errors on login form by @coronelcesar7
- Adding line height by @coronelcesar7
- [icons] added icon generation for different environments
- [gitignore] excluded android and ios binaries
- [pwa] added pwa icons
- Ui fixes and modal changes (#219) by @coronelcesar7 in [#219](https://github.com/MyRenegadeApp/rng-webapp/pull/219)
- Ui fixes for signup side by @coronelcesar7
- Feat/pincode (#223)

* feat(auth): add log in page

* feat(auth): replace dialog modal

* feat(auth): add forgot password

* feat(auth): merge with develop

* feat(auth): fix header

* fix: [login] added email type to the form

* feat(auth): add sign up

* feat(auth): add terms and conditions, privacy policy

* feat(auth): combine auth and striga

* feat(auth): fix step

* feat(auth): fix axios interceptors

* feat(auth): fix axios interceptors and add new flow

* feat(auth): fix axios interceptors

* fix: [ui-changes] updated small visual bugs

* feat(striga): fix striga change country

* fix: [router] vue-router removal

* feat[fixing]: fixing minors errors on login form

* feat[fixing]: adding line height

* feat(striga): fix auth

* fix: [scrolls] fixed multiple scroll issues

* feat: [icons] added icon generation for different environments

* feat: [gitignore] excluded android and ios binaries

* feat: [pwa] added pwa icons

* feat: [pincode] added pincode flow

* fix: [status-bar] fixed false positive

---------

Co-authored-by: Serhii Vashchenko <vashenko49@gmail.com>
Co-authored-by: german-blasco <german.blasco@myrenegade.net>
Co-authored-by: coronelcesar7 <cesar.coronel@myrenegade.net> by @german-blasco in [#223](https://github.com/MyRenegadeApp/rng-webapp/pull/223)
- Newerrormessages (#226) by @coronelcesar7 in [#226](https://github.com/MyRenegadeApp/rng-webapp/pull/226)
- [haptics] added haptics to buttons and actions (#227) by @german-blasco in [#227](https://github.com/MyRenegadeApp/rng-webapp/pull/227)
- **striga:** Fix sumsub plugin by @vashenko49
- Settings linked by @coronelcesar7
- ChangePassword redirecto to login by @coronelcesar7
- **striga:** Fix getAsset decimals by @vashenko49
- **zypto:** Manage pin modal by @lena0099
- **zypto:** Add new icons to icomoon by @lena0099
- [settings] added settings globally
- [biometrics] (wip) biometrics
- [biometrics] biometrics
- [biometrics] biometrics and translations
- [biometrics] biometrics and translations
- **zypto:** Add loading to zypto select network by @lena0099
- **zypto:** Add redirect to coin currency instead of network by @lena0099
- Asset selector by @coronelcesar7
- **RNG-562:** Add top up button by @lena0099
- Button disabled when amount is > balance by @coronelcesar7
- Fixes on transactions details by @coronelcesar7
- Fix blockchain issue by @coronelcesar7
- **update-coin-page:** Update select coin page by @lena0099
- **update-coin-page:** Update select coin page by @lena0099
- **update-coin-page:** Update zyptoAssetAdapter by @lena0099
- [tabs] added new tab bar (#238) by @german-blasco in [#238](https://github.com/MyRenegadeApp/rng-webapp/pull/238)
- **swap:** Enable plain input number by @vashenko49
- Network fee (#239) by @coronelcesar7 in [#239](https://github.com/MyRenegadeApp/rng-webapp/pull/239)
- Fixing fees by @coronelcesar7
- Feat[fix] delete a console.log and add Tostring for the amount by @coronelcesar7
- **tabbar:** Add transfer modal to tab bar by @vashenko49
- **tabbar:** Add transfer modal to tab bar by @vashenko49
- **RNG-595:** Fixed changing email address by @lena0099
- **RNG-591:** Fixed distance between OR and the 2 texts by @lena0099
- **RNG-591:** Fixed i18n for waiting list by @lena0099
- Feat/new-tab-bar (#243)

* feat: [tab-bar] added new tab bar animations

* feat: [tab-bar] (WIP) added new tab bar animations

* feat: [tab-bar] added tab bar transitions

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#243](https://github.com/MyRenegadeApp/rng-webapp/pull/243)
- [pinia-reset] added $reset to setup-type stores
- Balance always visible by @coronelcesar7
- **striga:** Fix striga eur transfer by @vashenko49
- **striga:** Fix striga eur transfer by @vashenko49
- **RNG-589:** Hide the navigation menu in waiting list (#246) by @lena0099 in [#246](https://github.com/MyRenegadeApp/rng-webapp/pull/246)
- **RNG-586:** Disabled when the user has not added any number in the OTP (#248) by @lena0099 in [#248](https://github.com/MyRenegadeApp/rng-webapp/pull/248)
- **RNG-582:** Added asterisks on the mandatory fields (#247) by @lena0099 in [#247](https://github.com/MyRenegadeApp/rng-webapp/pull/247)
- [version/upgrade] upgraded release version number
- **striga:** Fix striga eur transfer by @vashenko49
- **RNG-590:** Hide navbar for init page by @lena0099
- **RNG-587:** Added the timer for resending the OTP code by @lena0099
- [autofill] added ios save password and autofill
- New keys in english by @coronelcesar7
- [version-upgrade] updated version number
- **striga:** Fix striga swap input amount by @vashenko49
- **RNG-623:** PDF opens on mobile (android) by @lena0099
- **RNG-610:** Error message and calendar icon by @lena0099
- **striga:** Fix striga swap input amount by @vashenko49
- **striga:** Fix striga swap input amount by @vashenko49
- **striga:** Fix striga swap input amount by @vashenko49
- **striga:** Fix striga swap input amount by @vashenko49
- [settings] added tab bar to settings
- **RNG-614:** Otp timer for 30 min by @lena0099
- Forgot password message by @coronelcesar7
- Key for forgot password rule by @coronelcesar7
- Update en.json file by @coronelcesar7
- **RNG-615:** Fix OTP sign up flow by @lena0099
- [unified-home] (wip) unifying home pages
- [home-unify] (wip) unifying home pages
- [home-unify] (wip) refactored generic card generation, added card subtype and small fixes, pull to refresh in work
- [unified-home] (wip) added plastic and metal differenciation for zypto and card standarization
- [unified-home] (wip) adding fetching transactions on TransactionHistoryPage.vue
- [unified-home] finished unified home page
- [iban] added full iban to account details popup
- [pull-to-refresh] added pull to refresh to home page
- [routes] tabs hidden on all non-primary pages
- **pop-up-rewards:** Add pop-up to rewards page by @lena0099
- [crypto] added pull to refresh to crypto page
- [crypto] crypto balance now displays only crypto balance (excluding eur from iban)
- Feat(beneficiary) by @lena0099
- **RNG-635:** Add guard exception to transfer by @vashenko49
- **RNG-629:** Fix terms on condition link in terms and conditions page by @lena0099
- **RNG-624:** Fixed country label and field order. by @lena0099
- **beneficiary:** Add enter amount sepa by @lena0099
- **beneficiary:** Add choose external beneficiary by @lena0099
- **RNG-630:** Added link by @lena0099
- **RNG-630:** Added links by @lena0099
- **RNG-631:** Added links for General and Impersonation policy by @lena0099
- [partners] (wip) adding partners flow. fixed issue with crypto external send
- **beneficiary:** Merge with cross by @lena0099
- **beneficiary:** Fix feedbacks by @lena0099
- [partners] (wip) added select squad screen on subscriptions
- **beneficiary:** Fix feedbacks by @lena0099
- **beneficiary:** Fix feedbacks by @lena0099
- **beneficiary:** Fix feedbacks by @lena0099
- **update-squad-type:** Add update to one of our squad dialog by @vashenko49
- **update-squad-type:** Merge with cross by @vashenko49
- **update-squad-type:** Add i18n by @vashenko49
- **update-squad-type:** Update field subscription by @vashenko49
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- **rng-634:** Fix customer support and delete account (#287) by @lena0099 in [#287](https://github.com/MyRenegadeApp/rng-webapp/pull/287)
- **partner:** Add one time partner (#285) by @serhiivashchenko333 in [#285](https://github.com/MyRenegadeApp/rng-webapp/pull/285)
- Walletconnect test fix by @coronelcesar7
- CardsPage buttons test by @coronelcesar7
- Index.ts and NativeSettings.ts fix by @coronelcesar7
- [accent] added accent translation manager and husky by @german-blasco
- [accent] added accent git hook by @german-blasco
- [accent] added accent git hook by @german-blasco
- [accent] added accent git hook and auto stage locales by @german-blasco
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- [accent] synced strings by @german-blasco
- Capitalise header and add fr and pt on changeLenguage by @coronelcesar7
- **notification:** Add push notification to android by @vashenko49
- [actions] added cron and push actions to feat/cross by @german-blasco
- **RNG-569:** Add google authenticator by @lena0099
- [feature-flags] added feature flags through firebase by @german-blasco
- **RNG-569:** Used vueuse library to manage copy by @lena0099
- [striga] striga onboarding hidden with a feature flag by @german-blasco
- [striga] striga onboarding hidden with a feature flag by @german-blasco
- **striga:** Fix copy iban by @vashenko49
- **zypto_order_card_type:** Add select zypto card type by @vashenko49
- **zypto_order_card_type:** Fix feedbacks by @vashenko49
- [deeplinks] added ios and android native deeplinks by @german-blasco
- **amount_swap_input:** Change swap input by @lena0099
- **amount_swap_input:** Merge with cross by @lena0099
- **RNG-641:** Add tour for every new devices on external beneficiary by @lena0099
- **RNG-643:** Added a toast message by @lena0099
- **RNG-639:** Reset OTP and modal text by @lena0099
- **RNG-642:** Added toast message (#304) by @lena0099 in [#304](https://github.com/MyRenegadeApp/rng-webapp/pull/304)
- Btc price and rewards duplicate fix (#311) by @coronelcesar7 in [#311](https://github.com/MyRenegadeApp/rng-webapp/pull/311)
- Fxed fee bug (#319) by @coronelcesar7 in [#319](https://github.com/MyRenegadeApp/rng-webapp/pull/319)
- VIBAN (#323) by @coronelcesar7 in [#323](https://github.com/MyRenegadeApp/rng-webapp/pull/323)
- **sentry:** Add user's email and id to sentry (#325) by @serhiivashchenko333 in [#325](https://github.com/MyRenegadeApp/rng-webapp/pull/325)
- [currency-conversion] added currency conversion tools and centralized language selector tools by @german-blasco
- [viban] replaced vIBAN references in PT by @german-blasco
- **RNG-656:** Fix feedback cards section "web3card" (#331) by @serhiivashchenko333 in [#331](https://github.com/MyRenegadeApp/rng-webapp/pull/331)
- Eye on the form changePassword (#333) by @coronelcesar7 in [#333](https://github.com/MyRenegadeApp/rng-webapp/pull/333)
- Changepincode (#339) by @coronelcesar7 in [#339](https://github.com/MyRenegadeApp/rng-webapp/pull/339)
- [share] added native and web share (#341) by @german-blasco in [#341](https://github.com/MyRenegadeApp/rng-webapp/pull/341)
- **change-pin:** Add change pin (#338) by @lena0099 in [#338](https://github.com/MyRenegadeApp/rng-webapp/pull/338)
- **RNG-665:** Add link for terms and conditions (#349) by @lena0099 in [#349](https://github.com/MyRenegadeApp/rng-webapp/pull/349)
- **swap:** Fixed number rounding by @vashenko49
- **vault:** Add RNG support to vault by @vashenko49
- Tokens sorted by balance by @coronelcesar7
- **striga:** Add global dialog about out jurisdiction striga by @vashenko49
- **vault:** Change i18n en by @vashenko49
- Feat[fix] typo in changeLanguage by @coronelcesar7
- **swap:** Fix pol asset by @vashenko49
- **swap:** Fix position crypto input by @vashenko49
- **striga:** Fix striga onboard kyc reject screen (#361) by @serhiivashchenko333 in [#361](https://github.com/MyRenegadeApp/rng-webapp/pull/361)
- [labels] fixed labels and placeholders not being rendered, added haptic feedback to copy address by @german-blasco
- [vault] updated header UI by @german-blasco
- **striga:** Fix enter amount sepa by @vashenko49
- [vault] updated select network screen by @german-blasco
- **striga:** Fix from iban on enter amount sepa (#365) by @serhiivashchenko333 in [#365](https://github.com/MyRenegadeApp/rng-webapp/pull/365)
- [notifications] added ios notifications support by @german-blasco
- Withdrawfix (#377) by @coronelcesar7 in [#377](https://github.com/MyRenegadeApp/rng-webapp/pull/377)
- Feat/cache-zypto-transactions (#381)

* feat: [zypto] added zypto transactions cache

* feat: [zypto] added zypto transactions cache

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#381](https://github.com/MyRenegadeApp/rng-webapp/pull/381)
- [swap] (wip) first page
- [staking] merge conflicts
- [pipelines] migrated accent to develop branch
- [swap] (wip) home UI
- [swap] (wip) home page by @german-blasco
- [swap] (wip) connected to renegade wallet and mapped data to our internal data modeling by @german-blasco
- **striga:** Split endpoints to start kyc (#387) by @serhiivashchenko333 in [#387](https://github.com/MyRenegadeApp/rng-webapp/pull/387)
- Rework on withdraw part (#386) by @coronelcesar7 in [#386](https://github.com/MyRenegadeApp/rng-webapp/pull/386)
- [stake] added staking info screen by @german-blasco
- [swap] added token lists by @german-blasco
- [swap] finished token selector, amount selector and (wip) adding routes component by @german-blasco
- [swap] added route preview by @german-blasco
- [conversions] added caching to conversion rates by @german-blasco
- [swap] animated placeholders by @german-blasco
- [swap] added swap process rendering (wip) by @german-blasco
- [swap] added swap refresh by @german-blasco
- [hosted-cards] (wip) added hosted cards webview to app by @german-blasco
- [hosted-cards] working version of hosted cards by @german-blasco
- [hosted-cards] finished hosted cards by @german-blasco
- [hosted-cards] finished hosted cards by @german-blasco
- [hosted-cards] added translations by @german-blasco
- [hosted-cards] added translations by @german-blasco
- [hosted-cards] added feature flag by @german-blasco
- [gitignore] updated gitignore by @german-blasco
- [swap] added swap error handling, timer, placeholders and other improvements by @german-blasco
- [swap] added swap error handling, timer, placeholders and other improvements by @german-blasco
- [swap] finished basic swap by @german-blasco
- [storybook] (wip) adding storybook
- [storybook] (wip) adding storybook
- [storybook] (wip) adding storybook (cards)
- [storybook] (wip) adding storybook (general)
- [swap] added search globally to token selector by @german-blasco
- Feat/RNG-759-Swap-mobile (#418)

* fix: [RNG-759] fixed switch font size

* fix: [RNG-759] fixed switch font size

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#418](https://github.com/MyRenegadeApp/rng-webapp/pull/418)
- [pnpm] added wagmi core by @german-blasco
- **financial-dashboard:** Add financial dashboard (#406) by @lena0099 in [#406](https://github.com/MyRenegadeApp/rng-webapp/pull/406)
- [RNG-788] fixed jumping lights on keyboard opening
- [RNG-790] fixed multiple UI bugs
- [RNG-792] added extra flares to modals
- [swap] added max amount button
- [transfer] added multiple UI fixes to external transfers and swap

### 🐛 Bug Fixes

- [pr] removed random string by @german-blasco
- [pr] fixed absolute position by @german-blasco
- [copies] fixed copies routing by @german-blasco
- [src] fixed WalletConnect src by @german-blasco
- [coin-selector] fixed styling by @german-blasco
- [confirm-order] adjusted layout and font sizing by @german-blasco
- [deployment] fixed TS error by @german-blasco
- [deployment] fixed server not redirecting to ionic router by @german-blasco
- [order] added more logic and guards by @german-blasco
- [order] added more logic and guards by @german-blasco
- [order-on-the-way] added routing by @german-blasco
- [create-card-holder] added multiple validations, guards and android test by @german-blasco
- [guards] added logic to handle network errors by @german-blasco
- [android] added visual changes for tabs height and input widths by @german-blasco
- [api-calls] removed test logic for api calls by @german-blasco
- [RNG-382] fixed double nav bar by @german-blasco
- [otp] handled zeros by @german-blasco
- [pin] pin is now treated as a string to avoid initial zero removals by @german-blasco
- [RNG-381] fixed create card holder flow by @german-blasco
- [RNG-381] fixed create card holder flow by @german-blasco
- [kyc-guard] fixed kyc guard by @german-blasco
- [kyc-guard] fixed kyc guard on proof of address by @german-blasco
- [kyc-status-guard] now KYC redirects to payment flow when success by @german-blasco
- [order-card] added create order card deposit logic (pending to add logic for prod) by @german-blasco
- [top-up] added top up flow by @german-blasco
- [token-selector] filtering from token address when possible by @german-blasco
- [token-selector] usd amount now gets calculated correctly with long float numbers by @german-blasco
- [token-selector] currencies that you own now gets filtered by contract address to avoid mistakes by @german-blasco
- [transfer] now you can get native balances by @german-blasco
- [create-card-holder] loading state was blocking button by @german-blasco
- [create-card-holder] create user stepper now force fetches the card status by @german-blasco
- [guards] unified user creation guard by @german-blasco
- [guards] guards now load on view enter and fixed redirect if no cards by @german-blasco
- [country-select] countries with spaces can now be selected by @german-blasco
- [language-select] languages limited to english and spanish by @german-blasco
- [guards] reviewed and tested the whole card holder, kyc flow and kyc status guards by @german-blasco
- [signup-timeline] handled 404 on placeholders by @german-blasco
- [kyc] kyc status doesn't skip zypto and minor bugfixes by @german-blasco
- [ios-auth] changes to ios auth (wip) by @german-blasco
- [ios-auth] changes to ios auth by @german-blasco
- [kyc-status] added more possible messages for a pending status by @german-blasco
- [native-settings] native settings screen now gets invoked on ios by @german-blasco
- [kyc-status] added padding to kyc status img by @german-blasco
- [connect] fixed connect screen not redirecting to the next step sometimes if already connected by @german-blasco
- (auth) handled undefined token by @german-blasco
- (auth) handled undefined token by @german-blasco
- (ios) fixed header issues by @german-blasco
- (prod-issues) fixed multiple prod issues due to mismatched data (balance) by @german-blasco
- (prod-issues) fixed multiple prod issues due to mismatched data (cards) + top up logic by @german-blasco
- (comments) removed comments by @german-blasco
- (prod-fixes) added mapping for transactions, placeholders and minor visual fixes by @german-blasco
- (create-card-holder) card holder now is forced to be fetched by @german-blasco
- (transactions) no transactions message now is displayed again by @german-blasco
- (otp) otp code now resets after view leave by @german-blasco
- (header) header now has a blur on scroll by @german-blasco
- (wallet-switcher) switcher now disconnects wallet when selected by @german-blasco
- (modals) modals now have a proper border radius without white corners by @german-blasco
- (otp) now you can change the pin successfully when you see the pin first by @german-blasco
- (ios-fonts) fonts fixed in iOS devices by @german-blasco
- (ios-navigation) removed black bar on ios navigation + added blurred header by @german-blasco
- (block) force reload of the cards page after a card block by @german-blasco
- (see/change-pin) added improvements in navigation by @german-blasco
- (activate-card) fixed endpoint call by @german-blasco
- [prettier] fixed formatting and lint errors by @german-blasco
- Fix breadcrumbs by @coronelcesar7
- [scroll] fixed white background on scroll by @german-blasco
- [retry-interceptor] added more handlers by @german-blasco
- [retry-interceptor] added more handlers by @german-blasco
- [numpad] added numpad support for iOS by @german-blasco
- [attach-files] removed pdf attachment allowance by @german-blasco
- [missmatched-domain] fixed domain missmatch on walletconnect by @german-blasco
- [top-up] fixed eth top up, warning messages and enough funds validation by @german-blasco
- [top-up] fixed ios numeric input by @german-blasco
- [top-up] fixed not enough funds error message by @german-blasco
- [select-token] (wip) fixed select token load flickering by @german-blasco
- [ios] fixed ios UI going under the navbar by @german-blasco
- [payment] fixed sign transaction for native tokens not being displayed on trustwallet by @german-blasco
- [switcher] fixed native method for web3 switch by @german-blasco
- [switcher] hidden for non SEPA regions by @german-blasco
- [create-card-holder] added more validation and error feedback by @german-blasco
- [kyc] fixed issue date and disabled button during loading step by @german-blasco
- Fix/ReceivePage/comments by @alframirezRenegade
- Fix/newState by @alframirezRenegade
- [switcher] changed ios native function behaviour by @german-blasco
- [transactions] fixed wrong image being displayed by @german-blasco
- Switch unit test by @alframirezRenegade
- Fix [build & send] fixed error in build and optimize in wallet send by @alframirezRenegade
- [wallet] added base URL for web3auth token generation by @german-blasco
- [ios-functions] fixed switcher and back button by @german-blasco
- [ios-functions] fixed back button by @german-blasco
- [ios-safe-area] added safe area for zypto kyc flow by @german-blasco
- [pipelines] fixed env selector for web3auth by @german-blasco
- [pipelines] fixed env selector for web3auth by @german-blasco
- [asset-card]: fixed graph disappearing on ios cards by @german-blasco
- [asset-card]: fixed tests by @german-blasco
- [wallet]: fixed wallet states after dev merge by @german-blasco
- Fix/wallet-reviews by @alframirezRenegade
- Fix/decimals-error by @alframirezRenegade
- Fix/decimals-native-tokens by @alframirezRenegade
- [header] added custom header to avoid flares flickering, allow refresher logic and more fixes by @german-blasco
- [wallet] removed device shares verification by @german-blasco
- [wallet] removed device shares verification by @german-blasco
- [tests] updated web3auth test by @german-blasco
- [states] updated states for cards, added stores and added selected card state, transactions merged to cards and more by @german-blasco
- [switcher] fixed switcher going out of bounds by @german-blasco
- [zypto-select-coin] fixed MATIC (POL) not being displayed by @german-blasco
- [transaction-details] added fallback if status doesn't exist by @german-blasco
- [cards-decoupled] updated tests by @german-blasco
- [send-form] updated send asset form styles by @german-blasco
- [safe-areas] updated ios safe areas by @german-blasco
- [safe-areas] updated ios safe areas by @german-blasco
- [safe-areas] updated ios safe areas by @german-blasco
- [safe-areas] updated ios safe areas (navbar) by @german-blasco
- [safe-areas] updated ios safe areas (navbar) by @german-blasco
- [safe-areas] updated ios safe areas (navbar) by @german-blasco
- [safe-areas] updated ios safe areas (navbar) by @german-blasco
- [safe-areas] updated ios safe areas (navbar) by @german-blasco
- [safe-areas] updated ios safe areas (header) by @german-blasco
- [safe-areas] updated ios safe areas (header) by @german-blasco
- Fixed layout by @alframirezRenegade
- Fix/driverjs (#185)

* feat: [guided-tour] added a guided tour engine, updated the guided tour

* feat: [guided-tour] added a guided tour engine, updated the guided tour, only opens once per device

* fix: [tests] fixed tests

* feat: [android] added android build capabilities, removed rubber banding effect

* feat: [french-locations] added french locations

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#185](https://github.com/MyRenegadeApp/rng-webapp/pull/185)
- [modals] fixed action sheet first load
- [safe-areas] added safe-areas fix for android
- [navigation] fixed navigation issues for transfer page
- [safe-areas] fixed ios safe areas with fallback (wip)
- [usdt-transfers] fixed USDT transfers (#188) by @german-blasco in [#188](https://github.com/MyRenegadeApp/rng-webapp/pull/188)
- [icons] fixed missing icons on vault (#190) by @german-blasco in [#190](https://github.com/MyRenegadeApp/rng-webapp/pull/190)
- Fix/vault-icons (#191)

* fix: [icons] fixed missing icons on vault

* fix: [fonts] fixed barrocan-like font on graphs on iOS

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#191](https://github.com/MyRenegadeApp/rng-webapp/pull/191)
- [swap] fixed back gestures, safe areas and more
- [tests] fixed vault test (#204) by @german-blasco in [#204](https://github.com/MyRenegadeApp/rng-webapp/pull/204)
- [tests] fixed vault test
- [vault] fixed change network issue (#212) by @german-blasco in [#212](https://github.com/MyRenegadeApp/rng-webapp/pull/212)
- **select-network:** Fixed select network by @lena0099
- [zypto] USDT transfers (#189) by @german-blasco in [#189](https://github.com/MyRenegadeApp/rng-webapp/pull/189)
- [vault]: fixed vault and reward issuer (#213) by @german-blasco in [#213](https://github.com/MyRenegadeApp/rng-webapp/pull/213)
- [pipeline] (wip) inject env variables error
- [pipeline] (wip) inject env variables error
- [pipeline] (wip) inject env variables error
- [pipeline] (wip) inject env variables error
- [pipeline] (wip) inject env variables error
- [pipeline] (wip) inject env variables error
- [desktop] small desktop fixes
- [desktop] small desktop fixes
- [login] added email type to the form
- [wallet] added polyfills by @german-blasco
- [assets] moved assets to a computed value by @german-blasco
- [asset]: (wip) adding token decimals by @german-blasco
- [asset]: added token decimals by @german-blasco
- [asset]: added all history logic, transaction details by @german-blasco
- [transactions]: added types to transactions by @german-blasco
- [transactions]: merge conflicts by @german-blasco
- [receive]: merge conflicts by @german-blasco
- [receive]: merge conflicts by @german-blasco
- [home]: action buttons are now equally separated by @german-blasco
- [asset]: added safe areas by @german-blasco
- [home]: added guard if wallet doesn't exist by @german-blasco
- **striga:** Fix de json by @vashenko49
- **striga:** Fix switcher striga by @vashenko49
- **striga:** Fix crypto input by @vashenko49
- **striga:** Add terms and conditionals to onboard process by @vashenko49
- **striga:** Fix width otp component by @vashenko49
- [ui-changes] updated small visual bugs
- [router] vue-router removal
- [pipelines] updated node_env variables
- [scrolls] fixed multiple scroll issues
- [conflicts] fixed string conflicts
- [crypto] fixed decimal issues
- [crypto] fixed decimal issues in dev
- [crypto] fixed btc not showing on prod
- **select-network:** Fixed select network by @lena0099
- [copy] fixed select asset header
- [merge-conflicts] merge conflicts for icons
- [send-beneficiary] added errors, navigation, spacing and UX fixes
- [status-bar] handled error on web related to a native plugin
- [toasts] added toasts to otp flows
- [toasts] added toasts to otp flows
- [toasts] added toasts to otp flows
- Fix [] by @coronelcesar7
- [assets] removed duplicated safe area padding
- [pincode] fixed pincode create flow
- Fix decimals by @coronelcesar7
- [status-bar] fixed translucent status bar android
- **zypto:** Fix select coin (#249) by @lena0099 in [#249](https://github.com/MyRenegadeApp/rng-webapp/pull/249)
- [sumsub] fixed sumbsub x button, scrolls, tab animation jumps, flares jump fixed and ios code input numeric keyboard (#253) by @german-blasco in [#253](https://github.com/MyRenegadeApp/rng-webapp/pull/253)
- [password] fixed ios password bullets, autofill and keyboard fixes
- [keyboard] resize keyboard fixes
- [keyboard] handled error affecting websites
- [hover] limited hover to big screens
- [copies] modified copies to fix layout overflows
- [web3-switch] removed web3 switch
- [navbar] added tabbar visibility on other main screens
- [navbar] added tab bar visibility on other main screens
- **auth:** Fix log out by @vashenko49
- **RNG-636:** Separate language from login page by @vashenko49
- **RNG-636:** Fix language page by @vashenko49
- **sign-up:** Fix sign up error in console by @vashenko49
- **RNG-637:** Move striga guards from beforeEnter to ionViewDidEnter by @vashenko49
- **swap:** Fix swap min and max by @vashenko49
- **chart:** Fixed chart by @lena0099
- **chart:** Fixed chart by @lena0099 in [#288](https://github.com/MyRenegadeApp/rng-webapp/pull/288)
- **RNG-633:** Fixed Notifications, not Notification by @lena0099
- **striga:** Fix load assets by @vashenko49
- [accent] fixed accent variables by @german-blasco
- **appUrlOpen:** Add async to func by @vashenko49
- **zypto_order_card:** Fix redirect after kyc zypto by @vashenko49
- **zypto_order_card:** Save card type to local storage by @vashenko49
- **auth:** Fix auth interceptors (#303) by @serhiivashchenko333 in [#303](https://github.com/MyRenegadeApp/rng-webapp/pull/303)
- **auth:** Fix countries by @vashenko49
- **forgot_password_i18n:** Fixed i18n invalid linked format (#306) by @lena0099 in [#306](https://github.com/MyRenegadeApp/rng-webapp/pull/306)
- **RNG-643:** Fixed minimum transaction amount striga (#309) by @lena0099 in [#309](https://github.com/MyRenegadeApp/rng-webapp/pull/309)
- **vault:** Add pull to refresh (#307) by @serhiivashchenko333 in [#307](https://github.com/MyRenegadeApp/rng-webapp/pull/307)
- [keyboard] fixed scrolling issue on keyboard by @german-blasco
- [keyboard] fixed scrolling issue on keyboard by @german-blasco
- **RNG-648:** Fix img and small phone screen (#310) by @serhiivashchenko333 in [#310](https://github.com/MyRenegadeApp/rng-webapp/pull/310)
- **char_price_rng:** Add fix price and img to rng token (#312) by @serhiivashchenko333 in [#312](https://github.com/MyRenegadeApp/rng-webapp/pull/312)
- [sentry] ignore 401 errors by @german-blasco
- [striga] block striga onboard access by @german-blasco
- [striga] block striga onboard access by @german-blasco
- [input] fixed autofill issue on iOS for OTP inputs by @german-blasco
- **RNG-649:** Fix overflows are exagerated in transaction details screen (#313) by @serhiivashchenko333 in [#313](https://github.com/MyRenegadeApp/rng-webapp/pull/313)
- **RNG-646:** Remove x from change language settings (#315) by @serhiivashchenko333 in [#315](https://github.com/MyRenegadeApp/rng-webapp/pull/315)
- **customerSupportDialog:** Fixed buttons in modal for Customer support and delete account (#314) by @lena0099 in [#314](https://github.com/MyRenegadeApp/rng-webapp/pull/314)
- [transfer] fixed transfer guard on ios native platforms (#316) by @german-blasco in [#316](https://github.com/MyRenegadeApp/rng-webapp/pull/316)
- [cron] updated accent name by @german-blasco
- [cron] added PR bot to accent push by @german-blasco
- [cron] added PR bot to accent push by @german-blasco
- [cron] added PR bot to accent push by @german-blasco
- **RNG-655:** Fixed null is not an object (evaluating 'r.canvas.dispatchEvent') (#322) by @serhiivashchenko333 in [#322](https://github.com/MyRenegadeApp/rng-webapp/pull/322)
- [privacy-policy] removed intergiro by @german-blasco
- [input-state] fixed empty input state on iOS by @german-blasco
- [log-out] fixed log out button on the pincode screen by @german-blasco
- [scroll] fixed scroll issues (#336) by @german-blasco in [#336](https://github.com/MyRenegadeApp/rng-webapp/pull/336)
- [conversions] fixed conversions on assets view by @german-blasco
- [web3auth] web3auth connect redirect doesn't get invoked if connection isn't properly finished by @german-blasco
- [home] improved performance on homescreen loading times and added 5 retry attempts in case something goes wrong by @german-blasco
- [home] fixed zypto guard by @german-blasco
- [vault] fixed vault access by @german-blasco
- [home] fixed overflow on home tiles adding word break by @german-blasco
- [transaction-details] fixed transaction details screen by @german-blasco
- [translations] extracted hardcoded strings by @german-blasco
- [translations] extracted hardcoded strings by @german-blasco
- **RNG-672:** PIN Attempt Limit and Block System (#358) by @lena0099 in [#358](https://github.com/MyRenegadeApp/rng-webapp/pull/358)
- [t&c] striga t&cs redirect by @german-blasco
- [vault] fixed vault redirect blocking go back routes by @german-blasco
- [vault] improved placeholder behavior on vault and extracted translations by @german-blasco
- [asset-card] added + button to the asset card view by @german-blasco
- [vault] send button in asset view now works as expected by @german-blasco
- [vault] layout shifting with pull to refresh by @german-blasco
- [viban] copy iban now copies without spaces by @german-blasco
- **RNG-682:** Fix Order card (#364) by @lena0099 in [#364](https://github.com/MyRenegadeApp/rng-webapp/pull/364)
- [vault] fixed pricing not appearing in euros, added + symbol on the % if positive and small changes to crypto by @german-blasco
- [beta] removed beta label from header by @german-blasco
- **RNG-686:** Fix  attempt/attempts (#369) by @lena0099 in [#369](https://github.com/MyRenegadeApp/rng-webapp/pull/369)
- [ptr] fixed ptr infinite loading on homepage by @german-blasco
- [crypto] added buy and sell buttons, assets are now ordered and transaction card is now properly styled
- [crypto] fixed POL buy and sell
- Fix by @coronelcesar7
- [transfers] fixed transfer button measures by @german-blasco
- [guards] fixed login guard by @german-blasco
- [staking] added faq actions to staking by @german-blasco
- [crypto] fixed currency conversion issue in striga by @german-blasco
- [assets] added dynamic price conversion to all assets by @german-blasco
- [striga-onboarding] navbar hidden on striga onboarding by @german-blasco
- [outside-of-SEPA] added navbar to non elegible screen by @german-blasco
- **RNG-731:** Fix striga onboarding changes (#402) by @serhiivashchenko333 in [#402](https://github.com/MyRenegadeApp/rng-webapp/pull/402)
- **striga:** Change fee on swap page (#405) by @serhiivashchenko333 in [#405](https://github.com/MyRenegadeApp/rng-webapp/pull/405)
- **RNG-746:** Fixed click on min button swap (#407) by @serhiivashchenko333 in [#407](https://github.com/MyRenegadeApp/rng-webapp/pull/407)
- [RNG-761] fixed diff wallet padding
- [RNG-784] fixed icon alignment
- Fix/RNG-787 (#424)

* fix: [RNG-786] fixed network layout shift

* fix: [RNG-787] swap now resets on swap exit

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#424](https://github.com/MyRenegadeApp/rng-webapp/pull/424)
- [RNG-786] fixed network layout shift (#420) by @german-blasco in [#420](https://github.com/MyRenegadeApp/rng-webapp/pull/420)
- Fix/RNG-785 (#425)

* fix: [RNG-785] swap token balance now loads first open

* fix: [RNG-785] fixed network selector on swap

---------

Co-authored-by: german-blasco <german.blasco@myrenegade.net> by @german-blasco in [#425](https://github.com/MyRenegadeApp/rng-webapp/pull/425)
- **RNG-751:** Fixed zypto cards (#410) by @serhiivashchenko333 in [#410](https://github.com/MyRenegadeApp/rng-webapp/pull/410)
- **RNG-745:** Fixed upgrade squad trigger modal (#409) by @serhiivashchenko333 in [#409](https://github.com/MyRenegadeApp/rng-webapp/pull/409)
- **RNG-799:** Add hide current balance zypto transactions list page (#421) by @serhiivashchenko333 in [#421](https://github.com/MyRenegadeApp/rng-webapp/pull/421)
- **RNG-798:** Fix striga transaction list page (#422) by @serhiivashchenko333 in [#422](https://github.com/MyRenegadeApp/rng-webapp/pull/422)
- **RNG-796:** Fix settings page  (#431) by @serhiivashchenko333 in [#431](https://github.com/MyRenegadeApp/rng-webapp/pull/431)
- [vault] fixed token refresh when changing screen and pull to refresh
- [vault] fixed USDT send
- [swap] added max amount validation to swap
- [logout] fixed logging out causing slowliness
- [RNG-599] fixed login spacing
- [RNG-659] fixed topup input being triggable on load
- [navbar] fixed blur on ios tab bar by @german-blasco

### 🧪 Tests

- (cloudflare) cloudflare deployment by @german-blasco
- Test by @coronelcesar7

### 🧹 Chores

- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user
- Update version in package.json to by @actions-user

---

*Generated automatically from conventional commits.*
