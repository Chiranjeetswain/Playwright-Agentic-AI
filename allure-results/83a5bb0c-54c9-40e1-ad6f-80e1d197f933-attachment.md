# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Search employee by ID or name
- Location: tests\scrum-6.spec.js:152:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('Employee Id')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link "client brand banner" [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]:
                - generic [ref=e17]: 
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
                - generic [ref=e24]: Admin
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
                - generic [ref=e40]: PIM
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
                - generic [ref=e45]: Leave
            - listitem [ref=e46]:
              - link "Time" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
                - generic [ref=e53]: Time
            - listitem [ref=e54]:
              - link "Recruitment" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
                - generic [ref=e61]: Recruitment
            - listitem [ref=e62]:
              - link "My Info" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
                - generic [ref=e69]: My Info
            - listitem [ref=e70]:
              - link "Performance" [ref=e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
                - generic [ref=e79]: Performance
            - listitem [ref=e80]:
              - link "Dashboard" [ref=e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
                - generic [ref=e84]: Dashboard
            - listitem [ref=e85]:
              - link "Directory" [ref=e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
                - generic [ref=e89]: Directory
            - listitem [ref=e90]:
              - link "Maintenance" [ref=e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
                - generic [ref=e95]: Maintenance
            - listitem [ref=e96]:
              - link "Claim" [ref=e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
                - img [ref=e100]
                - generic [ref=e104]: Claim
            - listitem [ref=e105]:
              - link "Buzz" [ref=e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
                - generic [ref=e109]: Buzz
    - banner [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - text: 
          - heading "PIM" [level=6] [ref=e114]
        - link "Upgrade" [ref=e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e117] [cursor=pointer]: Upgrade
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125] [cursor=pointer]:
              - img "profile picture" [ref=e126]
              - paragraph [ref=e127]: Jay Rajale
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - listitem [ref=e132] [cursor=pointer]:
            - generic [ref=e133]:
              - text: Configuration
              - generic [ref=e134]: 
          - listitem [ref=e135] [cursor=pointer]:
            - link "Employee List" [ref=e136]:
              - /url: "#"
          - listitem [ref=e137] [cursor=pointer]:
            - link "Add Employee" [ref=e138]:
              - /url: "#"
          - listitem [ref=e139] [cursor=pointer]:
            - link "Reports" [ref=e140]:
              - /url: "#"
          - button "" [ref=e142] [cursor=pointer]:
            - generic [ref=e143]: 
  - generic [ref=e144]:
    - generic [ref=e146]:
      - generic [ref=e147]:
        - generic [ref=e148]:
          - heading "Employee Information" [level=5] [ref=e150]
          - button "" [ref=e153] [cursor=pointer]:
            - generic [ref=e154]: 
        - separator [ref=e155]
        - generic [ref=e157]:
          - generic [ref=e159]:
            - generic [ref=e161]:
              - generic [ref=e163]: Employee Name
              - textbox "Type for hints..." [ref=e167]
            - generic [ref=e169]:
              - generic [ref=e171]: Employee Id
              - textbox [ref=e173]
            - generic [ref=e175]:
              - generic [ref=e177]: Employment Status
              - generic [ref=e180] [cursor=pointer]:
                - generic [ref=e181]: "-- Select --"
                - generic [ref=e183]: 
            - generic [ref=e185]:
              - generic [ref=e187]: Include
              - generic [ref=e190] [cursor=pointer]:
                - generic [ref=e191]: Current Employees Only
                - generic [ref=e193]: 
            - generic [ref=e195]:
              - generic [ref=e197]: Supervisor Name
              - textbox "Type for hints..." [ref=e201]
            - generic [ref=e203]:
              - generic [ref=e205]: Job Title
              - generic [ref=e208] [cursor=pointer]:
                - generic [ref=e209]: "-- Select --"
                - generic [ref=e211]: 
            - generic [ref=e213]:
              - generic [ref=e215]: Sub Unit
              - generic [ref=e218] [cursor=pointer]:
                - generic [ref=e219]: "-- Select --"
                - generic [ref=e221]: 
          - separator [ref=e222]
          - generic [ref=e223]:
            - button "Reset" [ref=e224] [cursor=pointer]
            - button "Search" [ref=e225] [cursor=pointer]
      - generic [ref=e226]:
        - button " Add" [ref=e228] [cursor=pointer]:
          - generic [ref=e229]: 
          - text: Add
        - generic [ref=e230]:
          - separator [ref=e231]
          - generic [ref=e233]: (401) Records Found
        - table [ref=e235]:
          - rowgroup [ref=e236]:
            - row " Id  First (& Middle) Name  Last Name  Job Title  Employment Status  Sub Unit  Supervisor  Actions" [ref=e237]:
              - columnheader "" [ref=e238]:
                - generic [ref=e240] [cursor=pointer]:
                  - checkbox "" [ref=e241]
                  - generic [ref=e243]: 
              - columnheader "Id " [ref=e244]:
                - text: Id
                - generic [ref=e245]:
                  - generic [ref=e246] [cursor=pointer]: 
                  - text:  
              - columnheader "First (& Middle) Name " [ref=e247]:
                - text: First (& Middle) Name
                - generic [ref=e248]:
                  - generic [ref=e249] [cursor=pointer]: 
                  - text:  
              - columnheader "Last Name " [ref=e250]:
                - text: Last Name
                - generic [ref=e251]:
                  - generic [ref=e252] [cursor=pointer]: 
                  - text:  
              - columnheader "Job Title " [ref=e253]:
                - text: Job Title
                - generic [ref=e254]:
                  - generic [ref=e255] [cursor=pointer]: 
                  - text:  
              - columnheader "Employment Status " [ref=e256]:
                - text: Employment Status
                - generic [ref=e257]:
                  - generic [ref=e258] [cursor=pointer]: 
                  - text:  
              - columnheader "Sub Unit " [ref=e259]:
                - text: Sub Unit
                - generic [ref=e260]:
                  - generic [ref=e261] [cursor=pointer]: 
                  - text:  
              - columnheader "Supervisor " [ref=e262]:
                - text: Supervisor
                - generic [ref=e263]:
                  - generic [ref=e264] [cursor=pointer]: 
                  - text:  
              - columnheader "Actions" [ref=e265]
          - rowgroup [ref=e266]:
            - row " dfgsjsjdh 123445 34 444444  " [ref=e268] [cursor=pointer]:
              - cell "" [ref=e269]:
                - generic [ref=e272]:
                  - checkbox "" [ref=e273]
                  - generic [ref=e275]: 
              - cell "dfgsjsjdh" [ref=e276]:
                - generic [ref=e277]: dfgsjsjdh
              - cell "123445 34" [ref=e278]:
                - generic [ref=e279]: 123445 34
              - cell "444444" [ref=e280]:
                - generic [ref=e281]: "444444"
              - cell [ref=e282]
              - cell [ref=e283]
              - cell [ref=e284]
              - cell [ref=e285]
              - cell " " [ref=e286]:
                - generic [ref=e287]:
                  - button "" [ref=e288]:
                    - generic [ref=e289]: 
                  - button "" [ref=e290]:
                    - generic [ref=e291]: 
            - row " 0295 99N75 425 5TlV  " [ref=e293] [cursor=pointer]:
              - cell "" [ref=e294]:
                - generic [ref=e297]:
                  - checkbox "" [ref=e298]
                  - generic [ref=e300]: 
              - cell "0295" [ref=e301]:
                - generic [ref=e302]: "0295"
              - cell "99N75 425" [ref=e303]:
                - generic [ref=e304]: 99N75 425
              - cell "5TlV" [ref=e305]:
                - generic [ref=e306]: 5TlV
              - cell [ref=e307]
              - cell [ref=e308]
              - cell [ref=e309]
              - cell [ref=e310]
              - cell " " [ref=e311]:
                - generic [ref=e312]:
                  - button "" [ref=e313]:
                    - generic [ref=e314]: 
                  - button "" [ref=e315]:
                    - generic [ref=e316]: 
            - row " 0312 A8DCo 4Ys 010Z  " [ref=e318] [cursor=pointer]:
              - cell "" [ref=e319]:
                - generic [ref=e322]:
                  - checkbox "" [ref=e323]
                  - generic [ref=e325]: 
              - cell "0312" [ref=e326]:
                - generic [ref=e327]: "0312"
              - cell "A8DCo 4Ys" [ref=e328]:
                - generic [ref=e329]: A8DCo 4Ys
              - cell "010Z" [ref=e330]:
                - generic [ref=e331]: 010Z
              - cell [ref=e332]
              - cell [ref=e333]
              - cell [ref=e334]
              - cell [ref=e335]
              - cell " " [ref=e336]:
                - generic [ref=e337]:
                  - button "" [ref=e338]:
                    - generic [ref=e339]: 
                  - button "" [ref=e340]:
                    - generic [ref=e341]: 
            - row " 0202 aaaaaaaa eeeeeeeeeee  " [ref=e343] [cursor=pointer]:
              - cell "" [ref=e344]:
                - generic [ref=e347]:
                  - checkbox "" [ref=e348]
                  - generic [ref=e350]: 
              - cell "0202" [ref=e351]:
                - generic [ref=e352]: "0202"
              - cell "aaaaaaaa" [ref=e353]:
                - generic [ref=e354]: aaaaaaaa
              - cell "eeeeeeeeeee" [ref=e355]:
                - generic [ref=e356]: eeeeeeeeeee
              - cell [ref=e357]
              - cell [ref=e358]
              - cell [ref=e359]
              - cell [ref=e360]
              - cell " " [ref=e361]:
                - generic [ref=e362]:
                  - button "" [ref=e363]:
                    - generic [ref=e364]: 
                  - button "" [ref=e365]:
                    - generic [ref=e366]: 
            - row " 01715 Amelia Brown  " [ref=e368] [cursor=pointer]:
              - cell "" [ref=e369]:
                - generic [ref=e372]:
                  - checkbox "" [ref=e373]
                  - generic [ref=e375]: 
              - cell "01715" [ref=e376]:
                - generic [ref=e377]: "01715"
              - cell "Amelia" [ref=e378]:
                - generic [ref=e379]: Amelia
              - cell "Brown" [ref=e380]:
                - generic [ref=e381]: Brown
              - cell [ref=e382]
              - cell [ref=e383]
              - cell [ref=e384]
              - cell [ref=e385]
              - cell " " [ref=e386]:
                - generic [ref=e387]:
                  - button "" [ref=e388]:
                    - generic [ref=e389]: 
                  - button "" [ref=e390]:
                    - generic [ref=e391]: 
            - row " 0360 aniket t t  " [ref=e393] [cursor=pointer]:
              - cell "" [ref=e394]:
                - generic [ref=e397]:
                  - checkbox "" [ref=e398]
                  - generic [ref=e400]: 
              - cell "0360" [ref=e401]:
                - generic [ref=e402]: "0360"
              - cell "aniket t" [ref=e403]:
                - generic [ref=e404]: aniket t
              - cell "t" [ref=e405]:
                - generic [ref=e406]: t
              - cell [ref=e407]
              - cell [ref=e408]
              - cell [ref=e409]
              - cell [ref=e410]
              - cell " " [ref=e411]:
                - generic [ref=e412]:
                  - button "" [ref=e413]:
                    - generic [ref=e414]: 
                  - button "" [ref=e415]:
                    - generic [ref=e416]: 
            - row " 0367 Ash J Tyson  " [ref=e418] [cursor=pointer]:
              - cell "" [ref=e419]:
                - generic [ref=e422]:
                  - checkbox "" [ref=e423]
                  - generic [ref=e425]: 
              - cell "0367" [ref=e426]:
                - generic [ref=e427]: "0367"
              - cell "Ash J" [ref=e428]:
                - generic [ref=e429]: Ash J
              - cell "Tyson" [ref=e430]:
                - generic [ref=e431]: Tyson
              - cell [ref=e432]
              - cell [ref=e433]
              - cell [ref=e434]
              - cell [ref=e435]
              - cell " " [ref=e436]:
                - generic [ref=e437]:
                  - button "" [ref=e438]:
                    - generic [ref=e439]: 
                  - button "" [ref=e440]:
                    - generic [ref=e441]: 
            - row " EMP8879401 Auto_1778824879401 User_8  " [ref=e443] [cursor=pointer]:
              - cell "" [ref=e444]:
                - generic [ref=e447]:
                  - checkbox "" [ref=e448]
                  - generic [ref=e450]: 
              - cell "EMP8879401" [ref=e451]:
                - generic [ref=e452]: EMP8879401
              - cell "Auto_1778824879401" [ref=e453]:
                - generic [ref=e454]: Auto_1778824879401
              - cell "User_8" [ref=e455]:
                - generic [ref=e456]: User_8
              - cell [ref=e457]
              - cell [ref=e458]
              - cell [ref=e459]
              - cell [ref=e460]
              - cell " " [ref=e461]:
                - generic [ref=e462]:
                  - button "" [ref=e463]:
                    - generic [ref=e464]: 
                  - button "" [ref=e465]:
                    - generic [ref=e466]: 
            - row " 0303 bala kumar ravi  " [ref=e468] [cursor=pointer]:
              - cell "" [ref=e469]:
                - generic [ref=e472]:
                  - checkbox "" [ref=e473]
                  - generic [ref=e475]: 
              - cell "0303" [ref=e476]:
                - generic [ref=e477]: "0303"
              - cell "bala kumar" [ref=e478]:
                - generic [ref=e479]: bala kumar
              - cell "ravi" [ref=e480]:
                - generic [ref=e481]: ravi
              - cell [ref=e482]
              - cell [ref=e483]
              - cell [ref=e484]
              - cell [ref=e485]
              - cell " " [ref=e486]:
                - generic [ref=e487]:
                  - button "" [ref=e488]:
                    - generic [ref=e489]: 
                  - button "" [ref=e490]:
                    - generic [ref=e491]: 
            - row " 0292 bmrtahvwhibmrtahvwhi hbfqkhjfqbhbfqkhjfqb  " [ref=e493] [cursor=pointer]:
              - cell "" [ref=e494]:
                - generic [ref=e497]:
                  - checkbox "" [ref=e498]
                  - generic [ref=e500]: 
              - cell "0292" [ref=e501]:
                - generic [ref=e502]: "0292"
              - cell "bmrtahvwhibmrtahvwhi" [ref=e503]:
                - generic [ref=e504]: bmrtahvwhibmrtahvwhi
              - cell "hbfqkhjfqbhbfqkhjfqb" [ref=e505]:
                - generic [ref=e506]: hbfqkhjfqbhbfqkhjfqb
              - cell [ref=e507]
              - cell [ref=e508]
              - cell [ref=e509]
              - cell [ref=e510]
              - cell " " [ref=e511]:
                - generic [ref=e512]:
                  - button "" [ref=e513]:
                    - generic [ref=e514]: 
                  - button "" [ref=e515]:
                    - generic [ref=e516]: 
            - row " 7883 Cameron Benjamin Armstrong  " [ref=e518] [cursor=pointer]:
              - cell "" [ref=e519]:
                - generic [ref=e522]:
                  - checkbox "" [ref=e523]
                  - generic [ref=e525]: 
              - cell "7883" [ref=e526]:
                - generic [ref=e527]: "7883"
              - cell "Cameron Benjamin" [ref=e528]:
                - generic [ref=e529]: Cameron Benjamin
              - cell "Armstrong" [ref=e530]:
                - generic [ref=e531]: Armstrong
              - cell [ref=e532]
              - cell [ref=e533]
              - cell [ref=e534]
              - cell [ref=e535]
              - cell " " [ref=e536]:
                - generic [ref=e537]:
                  - button "" [ref=e538]:
                    - generic [ref=e539]: 
                  - button "" [ref=e540]:
                    - generic [ref=e541]: 
            - row " 0320 Charles Carter  " [ref=e543] [cursor=pointer]:
              - cell "" [ref=e544]:
                - generic [ref=e547]:
                  - checkbox "" [ref=e548]
                  - generic [ref=e550]: 
              - cell "0320" [ref=e551]:
                - generic [ref=e552]: "0320"
              - cell "Charles" [ref=e553]:
                - generic [ref=e554]: Charles
              - cell "Carter" [ref=e555]:
                - generic [ref=e556]: Carter
              - cell [ref=e557]
              - cell [ref=e558]
              - cell [ref=e559]
              - cell [ref=e560]
              - cell " " [ref=e561]:
                - generic [ref=e562]:
                  - button "" [ref=e563]:
                    - generic [ref=e564]: 
                  - button "" [ref=e565]:
                    - generic [ref=e566]: 
            - row " 00392 Charlotte Smith  " [ref=e568] [cursor=pointer]:
              - cell "" [ref=e569]:
                - generic [ref=e572]:
                  - checkbox "" [ref=e573]
                  - generic [ref=e575]: 
              - cell "00392" [ref=e576]:
                - generic [ref=e577]: "00392"
              - cell "Charlotte" [ref=e578]:
                - generic [ref=e579]: Charlotte
              - cell "Smith" [ref=e580]:
                - generic [ref=e581]: Smith
              - cell [ref=e582]
              - cell [ref=e583]
              - cell [ref=e584]
              - cell [ref=e585]
              - cell " " [ref=e586]:
                - generic [ref=e587]:
                  - button "" [ref=e588]:
                    - generic [ref=e589]: 
                  - button "" [ref=e590]:
                    - generic [ref=e591]: 
            - row " EMPW703180 Christophe Avery Walker  " [ref=e593] [cursor=pointer]:
              - cell "" [ref=e594]:
                - generic [ref=e597]:
                  - checkbox "" [ref=e598]
                  - generic [ref=e600]: 
              - cell "EMPW703180" [ref=e601]:
                - generic [ref=e602]: EMPW703180
              - cell "Christophe Avery" [ref=e603]:
                - generic [ref=e604]: Christophe Avery
              - cell "Walker" [ref=e605]:
                - generic [ref=e606]: Walker
              - cell [ref=e607]
              - cell [ref=e608]
              - cell [ref=e609]
              - cell [ref=e610]
              - cell " " [ref=e611]:
                - generic [ref=e612]:
                  - button "" [ref=e613]:
                    - generic [ref=e614]: 
                  - button "" [ref=e615]:
                    - generic [ref=e616]: 
            - row " 0363 Christopher Mcmillan  " [ref=e618] [cursor=pointer]:
              - cell "" [ref=e619]:
                - generic [ref=e622]:
                  - checkbox "" [ref=e623]
                  - generic [ref=e625]: 
              - cell "0363" [ref=e626]:
                - generic [ref=e627]: "0363"
              - cell "Christopher" [ref=e628]:
                - generic [ref=e629]: Christopher
              - cell "Mcmillan" [ref=e630]:
                - generic [ref=e631]: Mcmillan
              - cell [ref=e632]
              - cell [ref=e633]
              - cell [ref=e634]
              - cell [ref=e635]
              - cell " " [ref=e636]:
                - generic [ref=e637]:
                  - button "" [ref=e638]:
                    - generic [ref=e639]: 
                  - button "" [ref=e640]:
                    - generic [ref=e641]: 
            - row " 0667 Del1778826025404 M Target  " [ref=e643] [cursor=pointer]:
              - cell "" [ref=e644]:
                - generic [ref=e647]:
                  - checkbox "" [ref=e648]
                  - generic [ref=e650]: 
              - cell "0667" [ref=e651]:
                - generic [ref=e652]: "0667"
              - cell "Del1778826025404 M" [ref=e653]:
                - generic [ref=e654]: Del1778826025404 M
              - cell "Target" [ref=e655]:
                - generic [ref=e656]: Target
              - cell [ref=e657]
              - cell [ref=e658]
              - cell [ref=e659]
              - cell [ref=e660]
              - cell " " [ref=e661]:
                - generic [ref=e662]:
                  - button "" [ref=e663]:
                    - generic [ref=e664]: 
                  - button "" [ref=e665]:
                    - generic [ref=e666]: 
            - row " 0290 dhbrukkuzldhbrukkuzl ibuvlwtfsfibuvlwtfsf  " [ref=e668] [cursor=pointer]:
              - cell "" [ref=e669]:
                - generic [ref=e672]:
                  - checkbox "" [ref=e673]
                  - generic [ref=e675]: 
              - cell "0290" [ref=e676]:
                - generic [ref=e677]: "0290"
              - cell "dhbrukkuzldhbrukkuzl" [ref=e678]:
                - generic [ref=e679]: dhbrukkuzldhbrukkuzl
              - cell "ibuvlwtfsfibuvlwtfsf" [ref=e680]:
                - generic [ref=e681]: ibuvlwtfsfibuvlwtfsf
              - cell [ref=e682]
              - cell [ref=e683]
              - cell [ref=e684]
              - cell [ref=e685]
              - cell " " [ref=e686]:
                - generic [ref=e687]:
                  - button "" [ref=e688]:
                    - generic [ref=e689]: 
                  - button "" [ref=e690]:
                    - generic [ref=e691]: 
            - row " 0294 DHINA KARAN P  " [ref=e693] [cursor=pointer]:
              - cell "" [ref=e694]:
                - generic [ref=e697]:
                  - checkbox "" [ref=e698]
                  - generic [ref=e700]: 
              - cell "0294" [ref=e701]:
                - generic [ref=e702]: "0294"
              - cell "DHINA KARAN" [ref=e703]:
                - generic [ref=e704]: DHINA KARAN
              - cell "P" [ref=e705]:
                - generic [ref=e706]: P
              - cell [ref=e707]
              - cell [ref=e708]
              - cell [ref=e709]
              - cell [ref=e710]
              - cell " " [ref=e711]:
                - generic [ref=e712]:
                  - button "" [ref=e713]:
                    - generic [ref=e714]: 
                  - button "" [ref=e715]:
                    - generic [ref=e716]: 
            - row " 0660 Duncan Parker Ullrich  " [ref=e718] [cursor=pointer]:
              - cell "" [ref=e719]:
                - generic [ref=e722]:
                  - checkbox "" [ref=e723]
                  - generic [ref=e725]: 
              - cell "0660" [ref=e726]:
                - generic [ref=e727]: "0660"
              - cell "Duncan Parker" [ref=e728]:
                - generic [ref=e729]: Duncan Parker
              - cell "Ullrich" [ref=e730]:
                - generic [ref=e731]: Ullrich
              - cell [ref=e732]
              - cell [ref=e733]
              - cell [ref=e734]
              - cell [ref=e735]
              - cell " " [ref=e736]:
                - generic [ref=e737]:
                  - button "" [ref=e738]:
                    - generic [ref=e739]: 
                  - button "" [ref=e740]:
                    - generic [ref=e741]: 
            - row " 0201 eeeeeeeeeeeeeeeeeeeeeeee aaaaaaaaaaaaaaaaaaaa  " [ref=e743] [cursor=pointer]:
              - cell "" [ref=e744]:
                - generic [ref=e747]:
                  - checkbox "" [ref=e748]
                  - generic [ref=e750]: 
              - cell "0201" [ref=e751]:
                - generic [ref=e752]: "0201"
              - cell "eeeeeeeeeeeeeeeeeeeeeeee" [ref=e753]:
                - generic [ref=e754]: eeeeeeeeeeeeeeeeeeeeeeee
              - cell "aaaaaaaaaaaaaaaaaaaa" [ref=e755]:
                - generic [ref=e756]: aaaaaaaaaaaaaaaaaaaa
              - cell [ref=e757]
              - cell [ref=e758]
              - cell [ref=e759]
              - cell [ref=e760]
              - cell " " [ref=e761]:
                - generic [ref=e762]:
                  - button "" [ref=e763]:
                    - generic [ref=e764]: 
                  - button "" [ref=e765]:
                    - generic [ref=e766]: 
            - row " 09557 Emily Jones  " [ref=e768] [cursor=pointer]:
              - cell "" [ref=e769]:
                - generic [ref=e772]:
                  - checkbox "" [ref=e773]
                  - generic [ref=e775]: 
              - cell "09557" [ref=e776]:
                - generic [ref=e777]: "09557"
              - cell "Emily" [ref=e778]:
                - generic [ref=e779]: Emily
              - cell "Jones" [ref=e780]:
                - generic [ref=e781]: Jones
              - cell [ref=e782]
              - cell [ref=e783]
              - cell [ref=e784]
              - cell [ref=e785]
              - cell " " [ref=e786]:
                - generic [ref=e787]:
                  - button "" [ref=e788]:
                    - generic [ref=e789]: 
                  - button "" [ref=e790]:
                    - generic [ref=e791]: 
            - row " 1235 FName Mname LName  " [ref=e793] [cursor=pointer]:
              - cell "" [ref=e794]:
                - generic [ref=e797]:
                  - checkbox "" [ref=e798]
                  - generic [ref=e800]: 
              - cell "1235" [ref=e801]:
                - generic [ref=e802]: "1235"
              - cell "FName Mname" [ref=e803]:
                - generic [ref=e804]: FName Mname
              - cell "LName" [ref=e805]:
                - generic [ref=e806]: LName
              - cell [ref=e807]
              - cell [ref=e808]
              - cell [ref=e809]
              - cell [ref=e810]
              - cell " " [ref=e811]:
                - generic [ref=e812]:
                  - button "" [ref=e813]:
                    - generic [ref=e814]: 
                  - button "" [ref=e815]:
                    - generic [ref=e816]: 
            - row " ATPValue ftdkux ltsxgy  " [ref=e818] [cursor=pointer]:
              - cell "" [ref=e819]:
                - generic [ref=e822]:
                  - checkbox "" [ref=e823]
                  - generic [ref=e825]: 
              - cell "ATPValue" [ref=e826]:
                - generic [ref=e827]: ATPValue
              - cell "ftdkux" [ref=e828]:
                - generic [ref=e829]: ftdkux
              - cell "ltsxgy" [ref=e830]:
                - generic [ref=e831]: ltsxgy
              - cell [ref=e832]
              - cell [ref=e833]
              - cell [ref=e834]
              - cell [ref=e835]
              - cell " " [ref=e836]:
                - generic [ref=e837]:
                  - button "" [ref=e838]:
                    - generic [ref=e839]: 
                  - button "" [ref=e840]:
                    - generic [ref=e841]: 
            - row " ATPValue fthnvn ltwrrt  " [ref=e843] [cursor=pointer]:
              - cell "" [ref=e844]:
                - generic [ref=e847]:
                  - checkbox "" [ref=e848]
                  - generic [ref=e850]: 
              - cell "ATPValue" [ref=e851]:
                - generic [ref=e852]: ATPValue
              - cell "fthnvn" [ref=e853]:
                - generic [ref=e854]: fthnvn
              - cell "ltwrrt" [ref=e855]:
                - generic [ref=e856]: ltwrrt
              - cell [ref=e857]
              - cell [ref=e858]
              - cell [ref=e859]
              - cell [ref=e860]
              - cell " " [ref=e861]:
                - generic [ref=e862]:
                  - button "" [ref=e863]:
                    - generic [ref=e864]: 
                  - button "" [ref=e865]:
                    - generic [ref=e866]: 
            - row " ATPValue fthnvn ltwrrt  " [ref=e868] [cursor=pointer]:
              - cell "" [ref=e869]:
                - generic [ref=e872]:
                  - checkbox "" [ref=e873]
                  - generic [ref=e875]: 
              - cell "ATPValue" [ref=e876]:
                - generic [ref=e877]: ATPValue
              - cell "fthnvn" [ref=e878]:
                - generic [ref=e879]: fthnvn
              - cell "ltwrrt" [ref=e880]:
                - generic [ref=e881]: ltwrrt
              - cell [ref=e882]
              - cell [ref=e883]
              - cell [ref=e884]
              - cell [ref=e885]
              - cell " " [ref=e886]:
                - generic [ref=e887]:
                  - button "" [ref=e888]:
                    - generic [ref=e889]: 
                  - button "" [ref=e890]:
                    - generic [ref=e891]: 
            - row " ATPValue fthyfv ltrhtm  " [ref=e893] [cursor=pointer]:
              - cell "" [ref=e894]:
                - generic [ref=e897]:
                  - checkbox "" [ref=e898]
                  - generic [ref=e900]: 
              - cell "ATPValue" [ref=e901]:
                - generic [ref=e902]: ATPValue
              - cell "fthyfv" [ref=e903]:
                - generic [ref=e904]: fthyfv
              - cell "ltrhtm" [ref=e905]:
                - generic [ref=e906]: ltrhtm
              - cell [ref=e907]
              - cell [ref=e908]
              - cell [ref=e909]
              - cell [ref=e910]
              - cell " " [ref=e911]:
                - generic [ref=e912]:
                  - button "" [ref=e913]:
                    - generic [ref=e914]: 
                  - button "" [ref=e915]:
                    - generic [ref=e916]: 
            - row " ATPValue ftioiu ltpugr  " [ref=e918] [cursor=pointer]:
              - cell "" [ref=e919]:
                - generic [ref=e922]:
                  - checkbox "" [ref=e923]
                  - generic [ref=e925]: 
              - cell "ATPValue" [ref=e926]:
                - generic [ref=e927]: ATPValue
              - cell "ftioiu" [ref=e928]:
                - generic [ref=e929]: ftioiu
              - cell "ltpugr" [ref=e930]:
                - generic [ref=e931]: ltpugr
              - cell [ref=e932]
              - cell [ref=e933]
              - cell [ref=e934]
              - cell [ref=e935]
              - cell " " [ref=e936]:
                - generic [ref=e937]:
                  - button "" [ref=e938]:
                    - generic [ref=e939]: 
                  - button "" [ref=e940]:
                    - generic [ref=e941]: 
            - row " ATPValue ftioiu ltpugr  " [ref=e943] [cursor=pointer]:
              - cell "" [ref=e944]:
                - generic [ref=e947]:
                  - checkbox "" [ref=e948]
                  - generic [ref=e950]: 
              - cell "ATPValue" [ref=e951]:
                - generic [ref=e952]: ATPValue
              - cell "ftioiu" [ref=e953]:
                - generic [ref=e954]: ftioiu
              - cell "ltpugr" [ref=e955]:
                - generic [ref=e956]: ltpugr
              - cell [ref=e957]
              - cell [ref=e958]
              - cell [ref=e959]
              - cell [ref=e960]
              - cell " " [ref=e961]:
                - generic [ref=e962]:
                  - button "" [ref=e963]:
                    - generic [ref=e964]: 
                  - button "" [ref=e965]:
                    - generic [ref=e966]: 
            - row " ATPValue ftioiu ltpugr  " [ref=e968] [cursor=pointer]:
              - cell "" [ref=e969]:
                - generic [ref=e972]:
                  - checkbox "" [ref=e973]
                  - generic [ref=e975]: 
              - cell "ATPValue" [ref=e976]:
                - generic [ref=e977]: ATPValue
              - cell "ftioiu" [ref=e978]:
                - generic [ref=e979]: ftioiu
              - cell "ltpugr" [ref=e980]:
                - generic [ref=e981]: ltpugr
              - cell [ref=e982]
              - cell [ref=e983]
              - cell [ref=e984]
              - cell [ref=e985]
              - cell " " [ref=e986]:
                - generic [ref=e987]:
                  - button "" [ref=e988]:
                    - generic [ref=e989]: 
                  - button "" [ref=e990]:
                    - generic [ref=e991]: 
            - row " ATPValue ftioiu ltpugr  " [ref=e993] [cursor=pointer]:
              - cell "" [ref=e994]:
                - generic [ref=e997]:
                  - checkbox "" [ref=e998]
                  - generic [ref=e1000]: 
              - cell "ATPValue" [ref=e1001]:
                - generic [ref=e1002]: ATPValue
              - cell "ftioiu" [ref=e1003]:
                - generic [ref=e1004]: ftioiu
              - cell "ltpugr" [ref=e1005]:
                - generic [ref=e1006]: ltpugr
              - cell [ref=e1007]
              - cell [ref=e1008]
              - cell [ref=e1009]
              - cell [ref=e1010]
              - cell " " [ref=e1011]:
                - generic [ref=e1012]:
                  - button "" [ref=e1013]:
                    - generic [ref=e1014]: 
                  - button "" [ref=e1015]:
                    - generic [ref=e1016]: 
            - row " ATPValue ftndlm ltdyyf  " [ref=e1018] [cursor=pointer]:
              - cell "" [ref=e1019]:
                - generic [ref=e1022]:
                  - checkbox "" [ref=e1023]
                  - generic [ref=e1025]: 
              - cell "ATPValue" [ref=e1026]:
                - generic [ref=e1027]: ATPValue
              - cell "ftndlm" [ref=e1028]:
                - generic [ref=e1029]: ftndlm
              - cell "ltdyyf" [ref=e1030]:
                - generic [ref=e1031]: ltdyyf
              - cell [ref=e1032]
              - cell [ref=e1033]
              - cell [ref=e1034]
              - cell [ref=e1035]
              - cell " " [ref=e1036]:
                - generic [ref=e1037]:
                  - button "" [ref=e1038]:
                    - generic [ref=e1039]: 
                  - button "" [ref=e1040]:
                    - generic [ref=e1041]: 
            - row " ATPValue ftpjte ltpzkj  " [ref=e1043] [cursor=pointer]:
              - cell "" [ref=e1044]:
                - generic [ref=e1047]:
                  - checkbox "" [ref=e1048]
                  - generic [ref=e1050]: 
              - cell "ATPValue" [ref=e1051]:
                - generic [ref=e1052]: ATPValue
              - cell "ftpjte" [ref=e1053]:
                - generic [ref=e1054]: ftpjte
              - cell "ltpzkj" [ref=e1055]:
                - generic [ref=e1056]: ltpzkj
              - cell [ref=e1057]
              - cell [ref=e1058]
              - cell [ref=e1059]
              - cell [ref=e1060]
              - cell " " [ref=e1061]:
                - generic [ref=e1062]:
                  - button "" [ref=e1063]:
                    - generic [ref=e1064]: 
                  - button "" [ref=e1065]:
                    - generic [ref=e1066]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1068] [cursor=pointer]:
              - cell "" [ref=e1069]:
                - generic [ref=e1072]:
                  - checkbox "" [ref=e1073]
                  - generic [ref=e1075]: 
              - cell "ATPValue" [ref=e1076]:
                - generic [ref=e1077]: ATPValue
              - cell "ftyseo" [ref=e1078]:
                - generic [ref=e1079]: ftyseo
              - cell "ltzbbp" [ref=e1080]:
                - generic [ref=e1081]: ltzbbp
              - cell [ref=e1082]
              - cell [ref=e1083]
              - cell [ref=e1084]
              - cell [ref=e1085]
              - cell " " [ref=e1086]:
                - generic [ref=e1087]:
                  - button "" [ref=e1088]:
                    - generic [ref=e1089]: 
                  - button "" [ref=e1090]:
                    - generic [ref=e1091]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1093] [cursor=pointer]:
              - cell "" [ref=e1094]:
                - generic [ref=e1097]:
                  - checkbox "" [ref=e1098]
                  - generic [ref=e1100]: 
              - cell "ATPValue" [ref=e1101]:
                - generic [ref=e1102]: ATPValue
              - cell "ftyseo" [ref=e1103]:
                - generic [ref=e1104]: ftyseo
              - cell "ltzbbp" [ref=e1105]:
                - generic [ref=e1106]: ltzbbp
              - cell [ref=e1107]
              - cell [ref=e1108]
              - cell [ref=e1109]
              - cell [ref=e1110]
              - cell " " [ref=e1111]:
                - generic [ref=e1112]:
                  - button "" [ref=e1113]:
                    - generic [ref=e1114]: 
                  - button "" [ref=e1115]:
                    - generic [ref=e1116]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1118] [cursor=pointer]:
              - cell "" [ref=e1119]:
                - generic [ref=e1122]:
                  - checkbox "" [ref=e1123]
                  - generic [ref=e1125]: 
              - cell "ATPValue" [ref=e1126]:
                - generic [ref=e1127]: ATPValue
              - cell "ftyseo" [ref=e1128]:
                - generic [ref=e1129]: ftyseo
              - cell "ltzbbp" [ref=e1130]:
                - generic [ref=e1131]: ltzbbp
              - cell [ref=e1132]
              - cell [ref=e1133]
              - cell [ref=e1134]
              - cell [ref=e1135]
              - cell " " [ref=e1136]:
                - generic [ref=e1137]:
                  - button "" [ref=e1138]:
                    - generic [ref=e1139]: 
                  - button "" [ref=e1140]:
                    - generic [ref=e1141]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1143] [cursor=pointer]:
              - cell "" [ref=e1144]:
                - generic [ref=e1147]:
                  - checkbox "" [ref=e1148]
                  - generic [ref=e1150]: 
              - cell "ATPValue" [ref=e1151]:
                - generic [ref=e1152]: ATPValue
              - cell "ftyseo" [ref=e1153]:
                - generic [ref=e1154]: ftyseo
              - cell "ltzbbp" [ref=e1155]:
                - generic [ref=e1156]: ltzbbp
              - cell [ref=e1157]
              - cell [ref=e1158]
              - cell [ref=e1159]
              - cell [ref=e1160]
              - cell " " [ref=e1161]:
                - generic [ref=e1162]:
                  - button "" [ref=e1163]:
                    - generic [ref=e1164]: 
                  - button "" [ref=e1165]:
                    - generic [ref=e1166]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1168] [cursor=pointer]:
              - cell "" [ref=e1169]:
                - generic [ref=e1172]:
                  - checkbox "" [ref=e1173]
                  - generic [ref=e1175]: 
              - cell "ATPValue" [ref=e1176]:
                - generic [ref=e1177]: ATPValue
              - cell "ftyseo" [ref=e1178]:
                - generic [ref=e1179]: ftyseo
              - cell "ltzbbp" [ref=e1180]:
                - generic [ref=e1181]: ltzbbp
              - cell [ref=e1182]
              - cell [ref=e1183]
              - cell [ref=e1184]
              - cell [ref=e1185]
              - cell " " [ref=e1186]:
                - generic [ref=e1187]:
                  - button "" [ref=e1188]:
                    - generic [ref=e1189]: 
                  - button "" [ref=e1190]:
                    - generic [ref=e1191]: 
            - row " ATPValue ftyseo ltzbbp  " [ref=e1193] [cursor=pointer]:
              - cell "" [ref=e1194]:
                - generic [ref=e1197]:
                  - checkbox "" [ref=e1198]
                  - generic [ref=e1200]: 
              - cell "ATPValue" [ref=e1201]:
                - generic [ref=e1202]: ATPValue
              - cell "ftyseo" [ref=e1203]:
                - generic [ref=e1204]: ftyseo
              - cell "ltzbbp" [ref=e1205]:
                - generic [ref=e1206]: ltzbbp
              - cell [ref=e1207]
              - cell [ref=e1208]
              - cell [ref=e1209]
              - cell [ref=e1210]
              - cell " " [ref=e1211]:
                - generic [ref=e1212]:
                  - button "" [ref=e1213]:
                    - generic [ref=e1214]: 
                  - button "" [ref=e1215]:
                    - generic [ref=e1216]: 
            - row " 0315hh hh hh  " [ref=e1218] [cursor=pointer]:
              - cell "" [ref=e1219]:
                - generic [ref=e1222]:
                  - checkbox "" [ref=e1223]
                  - generic [ref=e1225]: 
              - cell "0315hh" [ref=e1226]:
                - generic [ref=e1227]: 0315hh
              - cell "hh" [ref=e1228]:
                - generic [ref=e1229]: hh
              - cell "hh" [ref=e1230]:
                - generic [ref=e1231]: hh
              - cell [ref=e1232]
              - cell [ref=e1233]
              - cell [ref=e1234]
              - cell [ref=e1235]
              - cell " " [ref=e1236]:
                - generic [ref=e1237]:
                  - button "" [ref=e1238]:
                    - generic [ref=e1239]: 
                  - button "" [ref=e1240]:
                    - generic [ref=e1241]: 
            - row " 0365 James Butler  " [ref=e1243] [cursor=pointer]:
              - cell "" [ref=e1244]:
                - generic [ref=e1247]:
                  - checkbox "" [ref=e1248]
                  - generic [ref=e1250]: 
              - cell "0365" [ref=e1251]:
                - generic [ref=e1252]: "0365"
              - cell "James" [ref=e1253]:
                - generic [ref=e1254]: James
              - cell "Butler" [ref=e1255]:
                - generic [ref=e1256]: Butler
              - cell [ref=e1257]
              - cell [ref=e1258]
              - cell [ref=e1259]
              - cell [ref=e1260]
              - cell " " [ref=e1261]:
                - generic [ref=e1262]:
                  - button "" [ref=e1263]:
                    - generic [ref=e1264]: 
                  - button "" [ref=e1265]:
                    - generic [ref=e1266]: 
            - row " Jay101 Jay Narayan Rajale HR Manager Full-Time Permanent Human Resources " [ref=e1268] [cursor=pointer]:
              - cell "" [ref=e1269]:
                - generic [ref=e1273]:
                  - checkbox "" [ref=e1274]
                  - generic [ref=e1276]: 
              - cell "Jay101" [ref=e1277]:
                - generic [ref=e1278]: Jay101
              - cell "Jay Narayan" [ref=e1279]:
                - generic [ref=e1280]: Jay Narayan
              - cell "Rajale" [ref=e1281]:
                - generic [ref=e1282]: Rajale
              - cell "HR Manager" [ref=e1283]:
                - generic [ref=e1284]: HR Manager
              - cell "Full-Time Permanent" [ref=e1285]:
                - generic [ref=e1286]: Full-Time Permanent
              - cell "Human Resources" [ref=e1287]:
                - generic [ref=e1288]: Human Resources
              - cell [ref=e1289]
              - cell "" [ref=e1290]:
                - button "" [ref=e1292]:
                  - generic [ref=e1293]: 
            - row " 0367010 Jobin Mathew Sam  " [ref=e1295] [cursor=pointer]:
              - cell "" [ref=e1296]:
                - generic [ref=e1299]:
                  - checkbox "" [ref=e1300]
                  - generic [ref=e1302]: 
              - cell "0367010" [ref=e1303]:
                - generic [ref=e1304]: "0367010"
              - cell "Jobin Mathew" [ref=e1305]:
                - generic [ref=e1306]: Jobin Mathew
              - cell "Sam" [ref=e1307]:
                - generic [ref=e1308]: Sam
              - cell [ref=e1309]
              - cell [ref=e1310]
              - cell [ref=e1311]
              - cell [ref=e1312]
              - cell " " [ref=e1313]:
                - generic [ref=e1314]:
                  - button "" [ref=e1315]:
                    - generic [ref=e1316]: 
                  - button "" [ref=e1317]:
                    - generic [ref=e1318]: 
            - row " 0655 John K Tester  " [ref=e1320] [cursor=pointer]:
              - cell "" [ref=e1321]:
                - generic [ref=e1324]:
                  - checkbox "" [ref=e1325]
                  - generic [ref=e1327]: 
              - cell "0655" [ref=e1328]:
                - generic [ref=e1329]: "0655"
              - cell "John K" [ref=e1330]:
                - generic [ref=e1331]: John K
              - cell "Tester" [ref=e1332]:
                - generic [ref=e1333]: Tester
              - cell [ref=e1334]
              - cell [ref=e1335]
              - cell [ref=e1336]
              - cell [ref=e1337]
              - cell " " [ref=e1338]:
                - generic [ref=e1339]:
                  - button "" [ref=e1340]:
                    - generic [ref=e1341]: 
                  - button "" [ref=e1342]:
                    - generic [ref=e1343]: 
            - row " 0303 joker john selvam  " [ref=e1345] [cursor=pointer]:
              - cell "" [ref=e1346]:
                - generic [ref=e1349]:
                  - checkbox "" [ref=e1350]
                  - generic [ref=e1352]: 
              - cell "0303" [ref=e1353]:
                - generic [ref=e1354]: "0303"
              - cell "joker john" [ref=e1355]:
                - generic [ref=e1356]: joker john
              - cell "selvam" [ref=e1357]:
                - generic [ref=e1358]: selvam
              - cell [ref=e1359]
              - cell [ref=e1360]
              - cell [ref=e1361]
              - cell [ref=e1362]
              - cell " " [ref=e1363]:
                - generic [ref=e1364]:
                  - button "" [ref=e1365]:
                    - generic [ref=e1366]: 
                  - button "" [ref=e1367]:
                    - generic [ref=e1368]: 
            - row " 0361 Joseph Evans  " [ref=e1370] [cursor=pointer]:
              - cell "" [ref=e1371]:
                - generic [ref=e1374]:
                  - checkbox "" [ref=e1375]
                  - generic [ref=e1377]: 
              - cell "0361" [ref=e1378]:
                - generic [ref=e1379]: "0361"
              - cell "Joseph" [ref=e1380]:
                - generic [ref=e1381]: Joseph
              - cell "Evans" [ref=e1382]:
                - generic [ref=e1383]: Evans
              - cell [ref=e1384]
              - cell [ref=e1385]
              - cell [ref=e1386]
              - cell [ref=e1387]
              - cell " " [ref=e1388]:
                - generic [ref=e1389]:
                  - button "" [ref=e1390]:
                    - generic [ref=e1391]: 
                  - button "" [ref=e1392]:
                    - generic [ref=e1393]: 
            - row " 0323 Joy Smith  " [ref=e1395] [cursor=pointer]:
              - cell "" [ref=e1396]:
                - generic [ref=e1399]:
                  - checkbox "" [ref=e1400]
                  - generic [ref=e1402]: 
              - cell "0323" [ref=e1403]:
                - generic [ref=e1404]: "0323"
              - cell "Joy" [ref=e1405]:
                - generic [ref=e1406]: Joy
              - cell "Smith" [ref=e1407]:
                - generic [ref=e1408]: Smith
              - cell [ref=e1409]
              - cell [ref=e1410]
              - cell [ref=e1411]
              - cell [ref=e1412]
              - cell " " [ref=e1413]:
                - generic [ref=e1414]:
                  - button "" [ref=e1415]:
                    - generic [ref=e1416]: 
                  - button "" [ref=e1417]:
                    - generic [ref=e1418]: 
            - row " 0317 Joy Smith  " [ref=e1420] [cursor=pointer]:
              - cell "" [ref=e1421]:
                - generic [ref=e1424]:
                  - checkbox "" [ref=e1425]
                  - generic [ref=e1427]: 
              - cell "0317" [ref=e1428]:
                - generic [ref=e1429]: "0317"
              - cell "Joy" [ref=e1430]:
                - generic [ref=e1431]: Joy
              - cell "Smith" [ref=e1432]:
                - generic [ref=e1433]: Smith
              - cell [ref=e1434]
              - cell [ref=e1435]
              - cell [ref=e1436]
              - cell [ref=e1437]
              - cell " " [ref=e1438]:
                - generic [ref=e1439]:
                  - button "" [ref=e1440]:
                    - generic [ref=e1441]: 
                  - button "" [ref=e1442]:
                    - generic [ref=e1443]: 
            - row " 0322 Joy Smith  " [ref=e1445] [cursor=pointer]:
              - cell "" [ref=e1446]:
                - generic [ref=e1449]:
                  - checkbox "" [ref=e1450]
                  - generic [ref=e1452]: 
              - cell "0322" [ref=e1453]:
                - generic [ref=e1454]: "0322"
              - cell "Joy" [ref=e1455]:
                - generic [ref=e1456]: Joy
              - cell "Smith" [ref=e1457]:
                - generic [ref=e1458]: Smith
              - cell [ref=e1459]
              - cell [ref=e1460]
              - cell [ref=e1461]
              - cell [ref=e1462]
              - cell " " [ref=e1463]:
                - generic [ref=e1464]:
                  - button "" [ref=e1465]:
                    - generic [ref=e1466]: 
                  - button "" [ref=e1467]:
                    - generic [ref=e1468]: 
            - row " 0359 Joy Smith  " [ref=e1470] [cursor=pointer]:
              - cell "" [ref=e1471]:
                - generic [ref=e1474]:
                  - checkbox "" [ref=e1475]
                  - generic [ref=e1477]: 
              - cell "0359" [ref=e1478]:
                - generic [ref=e1479]: "0359"
              - cell "Joy" [ref=e1480]:
                - generic [ref=e1481]: Joy
              - cell "Smith" [ref=e1482]:
                - generic [ref=e1483]: Smith
              - cell [ref=e1484]
              - cell [ref=e1485]
              - cell [ref=e1486]
              - cell [ref=e1487]
              - cell " " [ref=e1488]:
                - generic [ref=e1489]:
                  - button "" [ref=e1490]:
                    - generic [ref=e1491]: 
                  - button "" [ref=e1492]:
                    - generic [ref=e1493]: 
            - row " 0335 Joy Smith  " [ref=e1495] [cursor=pointer]:
              - cell "" [ref=e1496]:
                - generic [ref=e1499]:
                  - checkbox "" [ref=e1500]
                  - generic [ref=e1502]: 
              - cell "0335" [ref=e1503]:
                - generic [ref=e1504]: "0335"
              - cell "Joy" [ref=e1505]:
                - generic [ref=e1506]: Joy
              - cell "Smith" [ref=e1507]:
                - generic [ref=e1508]: Smith
              - cell [ref=e1509]
              - cell [ref=e1510]
              - cell [ref=e1511]
              - cell [ref=e1512]
              - cell " " [ref=e1513]:
                - generic [ref=e1514]:
                  - button "" [ref=e1515]:
                    - generic [ref=e1516]: 
                  - button "" [ref=e1517]:
                    - generic [ref=e1518]: 
        - navigation "Pagination Navigation" [ref=e1520]:
          - list [ref=e1521]:
            - listitem [ref=e1522]:
              - button "1" [ref=e1523] [cursor=pointer]
            - listitem [ref=e1524]:
              - button "2" [ref=e1525] [cursor=pointer]
            - listitem [ref=e1526]:
              - button "3" [ref=e1527] [cursor=pointer]
            - listitem [ref=e1528]:
              - button "4" [ref=e1529] [cursor=pointer]
            - listitem [ref=e1530]:
              - button "5" [ref=e1531] [cursor=pointer]
            - listitem [ref=e1532]:
              - button "" [ref=e1533] [cursor=pointer]:
                - generic [ref=e1534]: 
    - generic [ref=e1535]:
      - paragraph [ref=e1536]: OrangeHRM OS 5.8
      - paragraph [ref=e1537]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e1538] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
  58  |   await page.getByRole('button', { name: 'Save' }).click();
  59  |   await expect(page.getByText(username)).toBeVisible();
  60  | };
  61  | 
  62  | test.describe('SCRUM-6 OrangeHRM End-to-End Coverage', () => {
  63  |   test('Valid login using correct credentials', async ({ page }) => {
  64  |     // Navigate to the OrangeHRM login page.
  65  |     await page.goto(loginUrl);
  66  | 
  67  |     // expect: Login page loads successfully.
  68  |     await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  69  |     await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  70  |     await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  71  | 
  72  |     // Enter valid credentials and submit the login form.
  73  |     await page.getByRole('textbox', { name: 'Username' }).fill(adminUser);
  74  |     await page.getByRole('textbox', { name: 'Password' }).fill(adminPass);
  75  |     await page.getByRole('button', { name: 'Login' }).click();
  76  | 
  77  |     // expect: Dashboard or home page is displayed.
  78  |     await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList)/);
  79  |   });
  80  | 
  81  |   test('Invalid login credentials show an error', async ({ page }) => {
  82  |     // Navigate to the OrangeHRM login page.
  83  |     await page.goto(loginUrl);
  84  | 
  85  |     // Enter invalid credentials and submit the form.
  86  |     await page.getByRole('textbox', { name: 'Username' }).fill('BadUser');
  87  |     await page.getByRole('textbox', { name: 'Password' }).fill('BadPass');
  88  |     await page.getByRole('button', { name: 'Login' }).click();
  89  | 
  90  |     // expect: A clear invalid credentials error message is displayed.
  91  |     await expect(page.getByText('Invalid credentials')).toBeVisible();
  92  |     await expect(page).toHaveURL(loginUrl);
  93  |   });
  94  | 
  95  |   test('Secure logout returns to login page', async ({ page }) => {
  96  |     // Login with valid credentials.
  97  |     await login(page);
  98  | 
  99  |     // Click the logout action.
  100 |     await logout(page);
  101 | 
  102 |     // expect: The application redirects to the login page.
  103 |     await expect(page).toHaveURL(loginUrl);
  104 |   });
  105 | 
  106 |   test('Add and edit employee record', async ({ page }) => {
  107 |     // Login as HR Admin and navigate to employee management.
  108 |     await login(page);
  109 | 
  110 |     const firstName = `Test${Date.now()}`;
  111 |     const lastName = 'Employee';
  112 |     const fullName = `${firstName} ${lastName}`;
  113 | 
  114 |     // Add a new employee, save the record.
  115 |     await addEmployee(page, firstName, lastName);
  116 | 
  117 |     // expect: New employee record is created.
  118 |     await expect(page.getByText('Personal Details')).toBeVisible();
  119 | 
  120 |     // Search and edit details.
  121 |     const row = await selectEmployeeListRow(page, fullName);
  122 |     await row.locator('button').nth(0).click();
  123 | 
  124 |     const updatedLastName = `${lastName}-Updated`;
  125 |     await page.getByRole('textbox', { name: 'Last Name' }).fill(updatedLastName);
  126 |     await page.getByRole('button', { name: 'Save' }).click();
  127 | 
  128 |     // expect: Edited employee details are saved and visible.
  129 |     await expect(page.getByText(updatedLastName)).toBeVisible();
  130 |   });
  131 | 
  132 |   test('Delete an employee record', async ({ page }) => {
  133 |     // Login as HR Admin and create a record for deletion.
  134 |     await login(page);
  135 |     const firstName = `Del${Date.now()}`;
  136 |     const lastName = 'Target';
  137 |     const fullName = `${firstName} ${lastName}`;
  138 |     await addEmployee(page, firstName, lastName);
  139 | 
  140 |     // Locate the employee record eligible for deletion.
  141 |     const row = await selectEmployeeListRow(page, fullName);
  142 |     await row.locator('button').nth(1).click();
  143 | 
  144 |     // Confirm the delete action.
  145 |     await page.getByRole('button', { name: 'Yes, Delete' }).click();
  146 |     await page.getByRole('button', { name: 'Search' }).click();
  147 | 
  148 |     // expect: Employee record is removed from the list.
  149 |     await expect(page.locator('div[role="row"]', { hasText: fullName })).toHaveCount(0);
  150 |   });
  151 | 
  152 |   test('Search employee by ID or name', async ({ page }) => {
  153 |     // Navigate to employee search in employee management.
  154 |     await login(page);
  155 |     await page.goto(`${baseURL}/pim/viewEmployeeList`);
  156 | 
  157 |     // Search using a valid employee ID.
> 158 |     await page.getByLabel('Employee Id').fill('0385');
      |                                          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  159 |     await page.getByRole('button', { name: 'Search' }).click();
  160 |     await expect(page.locator('div[role="row"]', { hasText: '0385' })).toBeVisible();
  161 | 
  162 |     // Search using a valid employee name.
  163 |     await page.getByRole('button', { name: 'Reset' }).click();
  164 |     await page.getByLabel('Employee Name').fill('Alex Wilson');
  165 |     await page.getByRole('button', { name: 'Search' }).click();
  166 |     await expect(page.locator('div[role="row"]', { hasText: 'Alex Wilson' })).toBeVisible();
  167 |   });
  168 | 
  169 |   test('Apply for leave and view leave balance', async ({ page }) => {
  170 |     // Login as an employee and open the leave apply page.
  171 |     await login(page);
  172 |     await page.goto(`${baseURL}/leave/applyLeave`);
  173 | 
  174 |     // expect: Apply Leave page loads and leave balance information is shown.
  175 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  176 |     await expect(page.getByText('No Leave Types with Leave Balance')).toBeVisible();
  177 | 
  178 |     // Open leave balance page and verify available totals.
  179 |     await page.getByRole('link', { name: 'My Leave' }).click();
  180 |     await expect(page.getByText('My Leave')).toBeVisible();
  181 |   });
  182 | 
  183 |   test('Approve or reject leave requests', async ({ page }) => {
  184 |     // Login as a manager and open pending leave requests.
  185 |     await login(page);
  186 |     await page.goto(`${baseURL}/leave/viewLeaveList`);
  187 |     await expect(page.getByRole('button', { name: 'Approve' }).first()).toBeVisible();
  188 | 
  189 |     // Approve one request and reject another.
  190 |     await page.getByRole('button', { name: 'Approve' }).first().click();
  191 |     await page.getByRole('button', { name: 'Reject' }).first().click();
  192 | 
  193 |     // expect: Approval and rejection controls were exercised.
  194 |     await expect(page.getByText(/Status|Approved|Rejected|Pending/i)).toBeVisible();
  195 |   });
  196 | 
  197 |   test('Add candidate, upload resume, schedule interview', async ({ page }) => {
  198 |     // Login as a recruiter and open recruitment candidate creation.
  199 |     await login(page);
  200 |     await page.goto(`${baseURL}/recruitment/addCandidate`);
  201 | 
  202 |     const candidateName = `AutoCandidate ${Date.now()}`;
  203 |     const candidateEmail = `autocandidate${Date.now()}@example.com`;
  204 | 
  205 |     // Fill candidate profile details.
  206 |     await page.getByLabel('Candidate Name').fill(candidateName);
  207 |     await page.getByLabel('Email').fill(candidateEmail);
  208 |     await page.getByLabel('Contact Number').fill('5551234567');
  209 |     await page.getByLabel('Vacancy').click();
  210 |     await page.getByText('Payroll Administrator').click();
  211 |     await page.setInputFiles('input[type=file]', resumeFile);
  212 |     await page.getByRole('button', { name: 'Save' }).click();
  213 | 
  214 |     // expect: Candidate is added and visible in the recruitment list.
  215 |     await expect(page.getByText(candidateName)).toBeVisible();
  216 |   });
  217 | 
  218 |   test('Punch in/out and view attendance records', async ({ page }) => {
  219 |     // Login as an employee and open the Time module.
  220 |     await login(page);
  221 |     await page.goto(`${baseURL}/time/viewTimeModule`);
  222 | 
  223 |     // Open Punch In/Out from the Attendance menu.
  224 |     await page.getByText('Attendance').click();
  225 |     await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();
  226 |     await expect(page.getByText('Punch In/Out')).toBeVisible();
  227 | 
  228 |     // view employee attendance records as a manager.
  229 |     await page.getByRole('menuitem', { name: 'Employee Records' }).click();
  230 |     await expect(page.getByText('Employee Records')).toBeVisible();
  231 |   });
  232 | 
  233 |   test('Create user, assign role, reset password', async ({ page }) => {
  234 |     // Login as an admin and create a new system user.
  235 |     await login(page);
  236 |     const username = `user${Date.now()}`;
  237 |     const employeeName = 'Derrick Bennett';
  238 | 
  239 |     await addAdminUser(page, username, employeeName);
  240 | 
  241 |     // Assign a role and perform a password reset.
  242 |     const row = page.locator('div[role="row"]', { hasText: username }).first();
  243 |     await expect(row).toBeVisible();
  244 |     await row.locator('button').nth(1).click();
  245 |     await page.locator('input[type="checkbox"]').check();
  246 |     const passwordInputs = page.locator('input[type="password"]');
  247 |     await passwordInputs.nth(0).fill('NewPass123!');
  248 |     await passwordInputs.nth(1).fill('NewPass123!');
  249 |     await page.getByRole('button', { name: 'Save' }).click();
  250 |     await expect(page.getByText(username)).toBeVisible();
  251 |   });
  252 | 
  253 |   test('Update profile details and verify dashboard shortcuts', async ({ page }) => {
  254 |     // Login as an employee and open My Info.
  255 |     await login(page);
  256 |     await page.goto(`${baseURL}/pim/viewMyDetails`);
  257 | 
  258 |     // Update profile details.
```