@echo off
echo Création de la structure LearnIt...

REM ===== 01_Fondamentaux =====
mkdir "01_Fondamentaux\Architecture\exercices\corrections" 2>nul
mkdir "01_Fondamentaux\Architecture\ressources" 2>nul
type nul > "01_Fondamentaux\Architecture\cours.md" 2>nul
type nul > "01_Fondamentaux\Architecture\exercices\exo1.md" 2>nul
type nul > "01_Fondamentaux\Architecture\exercices\corrections\exo1_correction.md" 2>nul
type nul > "01_Fondamentaux\Architecture\ressources\liens.md" 2>nul

mkdir "01_Fondamentaux\MERISE\exercices\corrections" 2>nul
mkdir "01_Fondamentaux\MERISE\ressources" 2>nul
type nul > "01_Fondamentaux\MERISE\cours.md" 2>nul
type nul > "01_Fondamentaux\MERISE\exercices\exo1.md" 2>nul
type nul > "01_Fondamentaux\MERISE\exercices\corrections\exo1_correction.md" 2>nul
type nul > "01_Fondamentaux\MERISE\ressources\liens.md" 2>nul

mkdir "01_Fondamentaux\UML\exercices\corrections" 2>nul
mkdir "01_Fondamentaux\UML\ressources" 2>nul
type nul > "01_Fondamentaux\UML\cours.md" 2>nul
type nul > "01_Fondamentaux\UML\exercices\exo1.md" 2>nul
type nul > "01_Fondamentaux\UML\exercices\corrections\exo1_correction.md" 2>nul
type nul > "01_Fondamentaux\UML\ressources\liens.md" 2>nul

REM ===== 02_Programmation =====
mkdir "02_Programmation\HTML_CSS_Bootstrap\exercices\01_html" 2>nul
mkdir "02_Programmation\HTML_CSS_Bootstrap\exercices\02_css_flexbox" 2>nul
mkdir "02_Programmation\HTML_CSS_Bootstrap\exercices\03_css_grid" 2>nul
mkdir "02_Programmation\HTML_CSS_Bootstrap\exercices\04_bootstrap" 2>nul
mkdir "02_Programmation\HTML_CSS_Bootstrap\ressources" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\cours.md" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\exercices\01_html\exo.md" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\exercices\02_css_flexbox\exo.md" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\exercices\03_css_grid\exo.md" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\exercices\04_bootstrap\exo.md" 2>nul
type nul > "02_Programmation\HTML_CSS_Bootstrap\ressources\liens.md" 2>nul

mkdir "02_Programmation\PHP_MySQL\exercices\01_bases" 2>nul
mkdir "02_Programmation\PHP_MySQL\exercices\02_CRUD" 2>nul
mkdir "02_Programmation\PHP_MySQL\exercices\03_auth" 2>nul
mkdir "02_Programmation\PHP_MySQL\ressources" 2>nul
type nul > "02_Programmation\PHP_MySQL\cours.md" 2>nul
type nul > "02_Programmation\PHP_MySQL\exercices\01_bases\exo.md" 2>nul
type nul > "02_Programmation\PHP_MySQL\exercices\02_CRUD\exo.md" 2>nul
type nul > "02_Programmation\PHP_MySQL\exercices\03_auth\exo.md" 2>nul
type nul > "02_Programmation\PHP_MySQL\ressources\liens.md" 2>nul

mkdir "02_Programmation\POO\exercices\01_classes" 2>nul
mkdir "02_Programmation\POO\exercices\02_heritage" 2>nul
mkdir "02_Programmation\POO\exercices\03_polymorphisme" 2>nul
mkdir "02_Programmation\POO\ressources" 2>nul
type nul > "02_Programmation\POO\cours.md" 2>nul
type nul > "02_Programmation\POO\exercices\01_classes\exo.md" 2>nul
type nul > "02_Programmation\POO\exercices\02_heritage\exo.md" 2>nul
type nul > "02_Programmation\POO\exercices\03_polymorphisme\exo.md" 2>nul
type nul > "02_Programmation\POO\ressources\liens.md" 2>nul

REM ===== 03_Donnees =====
mkdir "03_Donnees\BDD_SSI\exercices\01_modele_relationnel" 2>nul
mkdir "03_Donnees\BDD_SSI\exercices\02_cles_contraintes" 2>nul
mkdir "03_Donnees\BDD_SSI\exercices\03_transactions" 2>nul
mkdir "03_Donnees\BDD_SSI\ressources" 2>nul
type nul > "03_Donnees\BDD_SSI\cours.md" 2>nul
type nul > "03_Donnees\BDD_SSI\exercices\01_modele_relationnel\exo.md" 2>nul
type nul > "03_Donnees\BDD_SSI\exercices\02_cles_contraintes\exo.md" 2>nul
type nul > "03_Donnees\BDD_SSI\exercices\03_transactions\exo.md" 2>nul
type nul > "03_Donnees\BDD_SSI\ressources\liens.md" 2>nul

mkdir "03_Donnees\SQL\exercices\01_bases" 2>nul
mkdir "03_Donnees\SQL\exercices\02_joins" 2>nul
mkdir "03_Donnees\SQL\exercices\03_group_by_having" 2>nul
mkdir "03_Donnees\SQL\exercices\04_sous_requetes" 2>nul
mkdir "03_Donnees\SQL\ressources" 2>nul
type nul > "03_Donnees\SQL\cours.md" 2>nul
type nul > "03_Donnees\SQL\exercices\01_bases\exo.md" 2>nul
type nul > "03_Donnees\SQL\exercices\02_joins\exo.md" 2>nul
type nul > "03_Donnees\SQL\exercices\03_group_by_having\exo.md" 2>nul
type nul > "03_Donnees\SQL\exercices\04_sous_requetes\exo.md" 2>nul
type nul > "03_Donnees\SQL\ressources\liens.md" 2>nul

REM ===== 04_Reseaux_Systemes =====
mkdir "04_Reseaux_Systemes\Reseaux\exercices\01_osi_tcpip" 2>nul
mkdir "04_Reseaux_Systemes\Reseaux\exercices\02_ip_routage" 2>nul
mkdir "04_Reseaux_Systemes\Reseaux\ressources" 2>nul
type nul > "04_Reseaux_Systemes\Reseaux\cours.md" 2>nul
type nul > "04_Reseaux_Systemes\Reseaux\exercices\01_osi_tcpip\exo.md" 2>nul
type nul > "04_Reseaux_Systemes\Reseaux\exercices\02_ip_routage\exo.md" 2>nul
type nul > "04_Reseaux_Systemes\Reseaux\ressources\liens.md" 2>nul

mkdir "04_Reseaux_Systemes\Systemes\exercices" 2>nul
mkdir "04_Reseaux_Systemes\Systemes\ressources" 2>nul
type nul > "04_Reseaux_Systemes\Systemes\cours.md" 2>nul
type nul > "04_Reseaux_Systemes\Systemes\exercices\exo1.md" 2>nul
type nul > "04_Reseaux_Systemes\Systemes\ressources\liens.md" 2>nul

mkdir "04_Reseaux_Systemes\Linux\exercices\01_bash" 2>nul
mkdir "04_Reseaux_Systemes\Linux\exercices\02_permissions" 2>nul
mkdir "04_Reseaux_Systemes\Linux\exercices\03_services" 2>nul
mkdir "04_Reseaux_Systemes\Linux\ressources" 2>nul
type nul > "04_Reseaux_Systemes\Linux\cours.md" 2>nul
type nul > "04_Reseaux_Systemes\Linux\exercices\01_bash\exo.md" 2>nul
type nul > "04_Reseaux_Systemes\Linux\exercices\02_permissions\exo.md" 2>nul
type nul > "04_Reseaux_Systemes\Linux\exercices\03_services\exo.md" 2>nul
type nul > "04_Reseaux_Systemes\Linux\ressources\liens.md" 2>nul

REM ===== 05_Outils_Methodes =====
mkdir "05_Outils_Methodes\Git\exercices" 2>nul
mkdir "05_Outils_Methodes\Git\ressources" 2>nul
type nul > "05_Outils_Methodes\Git\cours.md" 2>nul
type nul > "05_Outils_Methodes\Git\exercices\exo1.md" 2>nul
type nul > "05_Outils_Methodes\Git\ressources\liens.md" 2>nul

mkdir "05_Outils_Methodes\Excel\exercices" 2>nul
mkdir "05_Outils_Methodes\Excel\ressources" 2>nul
type nul > "05_Outils_Methodes\Excel\cours.md" 2>nul
type nul > "05_Outils_Methodes\Excel\exercices\exo1.md" 2>nul
type nul > "05_Outils_Methodes\Excel\ressources\liens.md" 2>nul

mkdir "05_Outils_Methodes\Genie_Logiciel\exercices" 2>nul
mkdir "05_Outils_Methodes\Genie_Logiciel\ressources" 2>nul
type nul > "05_Outils_Methodes\Genie_Logiciel\cours.md" 2>nul
type nul > "05_Outils_Methodes\Genie_Logiciel\exercices\exo1.md" 2>nul
type nul > "05_Outils_Methodes\Genie_Logiciel\ressources\liens.md" 2>nul

REM ===== 06_Projets =====
mkdir "06_Projets\Projet_1_Blog_PHP" 2>nul
mkdir "06_Projets\Projet_2_Gestion_Stock" 2>nul
mkdir "06_Projets\Projet_3_API" 2>nul
type nul > "06_Projets\Projet_1_Blog_PHP\README.md" 2>nul
type nul > "06_Projets\Projet_2_Gestion_Stock\README.md" 2>nul
type nul > "06_Projets\Projet_3_API\README.md" 2>nul

REM ===== 07_Cheatsheets =====
type nul > "07_Cheatsheets\git_commands.md" 2>nul
type nul > "07_Cheatsheets\sql_commands.md" 2>nul
type nul > "07_Cheatsheets\linux_commands.md" 2>nul
type nul > "07_Cheatsheets\php_functions.md" 2>nul

echo Structure créée avec succès !
pause