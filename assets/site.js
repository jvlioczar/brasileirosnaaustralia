(function(){
/* ================= DADOS =================
   Criadores: "Nome|perfil|tipos|cidade"
   tipos: d = Dicas de intercâmbio · t = Trabalho · h = Humor · v = Fotos e vlogs
   cidade vazia = a confirmar. Use exatamente o nome da lista CITIES abaixo. */
const TYPES={d:"Dicas de intercâmbio",t:"Trabalho",h:"Humor",v:"Fotos e vlogs",p:"Perfil pessoal"};
const CREATORS_RAW=`Julio Cesar Prava|gdayjulio|dhv|Brisbane
Pietra Burga|_pburgaa_|p|
Duda Marcon|dudamarcoon|p|
Maria Clara|maria_clara12489|p|
Clara Politi|clarinha.politi|p|
Amanda Straessli|amandastraessli|p|
Lucas Varotto|lucasvarotto_|p|Gold Coast
Karina Arriagada|kariarriagada_|p|
Fernanda Santarosa|myaushome|v|Sydney
Natalia Lubarino|nat.lubarino|p|
Luiza Florenque|lflorenque|p|Gold Coast
Estevão Gabriel|estevao_ogabriel|p|Brisbane
Paula Buch|paulabuch|p|
Dayane Silveira|dayanesilveir.a|p|Brisbane
Thayane Jones|thayyjones|p|Brisbane
Altemira Schliebe|altemiraschliebe|p|
Bruna Alves|brxnalvs|p|Gold Coast
Stephanie Hiendlmayer Pollier|steph_pollier|p|
Thais Savacini|thaissavacini|p|Gold Coast
Chiara Goulart|chiaragoulart|p|
Dani Hartwig|danihartwig|p|
Natália Kowalczuk|natykowalczuk|p|Brisbane
Emily Guarnieri|emily.guarnieri|p|
Rafaela Bussotti|rafabussotti|p|
Sofia Costa Reis|sofiareis.d|p|
Nicole Camargo|nicole.camargo|p|
Rafaela Queiroz|rafaeelaq|p|
Bea F. Martinez|beafmartinez|p|Gold Coast
Letícia Junqueira|leticia.junqueiraa|p|Gold Coast
Louen|morelewix|p|
Nathalie Rocha|nathalieroc|p|
Thiago Tenório|tenoriothiago|p|
Isabela Costa|isascost|p|
Izabela Zibetti|izabelazibetti|p|Gold Coast
Carolina Pileggi|caapileggi|p|Brisbane
Tayse Carvalho|cstayse|p|Brisbane
Mariana Ribeiro Gasperini|marianagasperinii_|p|Brisbane
Lorena Fontaniello|lorenafontaniello|p|Gold Coast
Maria Eduarda|mariadudaacs|p|Gold Coast
Fernanda Franca Pércia|fernandapercia|p|Brisbane
Paloma Rocha Nery|paloma.nery_au|p|Gold Coast
Roberta Wendt|beta_wendt|p|Brisbane
Sophia Zagare|_szagare|p|Brisbane
Laiz Macedo Conti|laizmconti_|p|
Mel Marques|melki_marques|p|
Letícia Maria|leticiamaria611|p|
Thata Brandão|thatabrandaomakeup|t|Sydney
Lindsay Bella|lindsaybellam|p|Sydney
J. Tremea|tremeea|p|Sydney
Yume Ferrarezi|yumeferrarezi|p|
Bia Thomazi|biathomazii|p|Gold Coast
Vanessa Matos|vanessavmatos|p|Brisbane
Bebel Marks|bebelmarks|p|Brisbane
Débora Flôr|deboraflorr|p|
Bruna Maschio|bruna_maschio|p|
Mell Delisio|mell.cd|p|Brasil
Fernanda Roche|fernandaroche_|t|
Juliana Ridieri|moveon.aus|t|
Gabriela Mazzali|gsmazzali|p|
Priscila Andrade|iamprih|p|Sydney
Iarla Miotti|iarlamiotti|p|
Alisson Lima|lissonlima|p|
Duda Moraes|moraess_du|p|
Karolaine Cunha|karolaineccunha|p|Brisbane
Diana Caroline|eudianacarol|p|Gold Coast
Giovanna Dalpino|gidalpino|p|
Lucas Bastos Freire|lucasbf_catatau|p|Sunshine Coast
Helen Santos|helenrsantos_|p|
Isabelle Rimes|isabellerimes|p|
Amanda Paixão|amandaspx|p|
Carol Oliveira|carol.0liveira|p|
Brenda Malfatti|malfattibre|p|Sydney
Lucas Halving|lucashalving|p|Brasil
Elaine Salmistraro|esalmistraro|p|Brasil
Amanda Salomão|amandamssalomao|t|Sydney
Júlia Brasil|jubsbrasil|p|Brisbane
Francielli Angelotti|francielliangelotti|p|Sydney
Camila Alcântara Dantas|camilaalcantarad|p|Sydney
Natana Zolini|natanazolini.art|p|
Juliana Moreira|juliana.bertolli|p|
Sayonara Machado|psicologasayonara_|p|
Marcella Bade|marcellabade|p|
Marina Ribeiro|marinaribeiropersonal|t|
Gabriela Cacau|gabcacauphotography|t|Sydney
Lilian Eilert|lilianeilertvisagist|p|
Sophia de Mattos|sophismattos|p|
Vanessa Dantas|ps.vanessadantas|t|
Lidiane Barros|lidianebarroschiro|t|
Lucas Borba|lucasdiborba|t|
Fabio Generoso|o.generoso|t|
Zevê|zv.zeve|p|Sydney
Patricia Martins|patriciapsychologist|t|
Isabela Ramos|isabela_ramos|p|Byron Bay
Taysa Ferreira|taysa__ferreira|t|
Thabata Espindola|thabatadoula|t|Sydney
Fab Grimaldi|balletfolk|p|
Fabiana De Donato|fabianadedonato|d|Sydney
Flávia de Carvalho|flavia._de.carvalho|p|
Júlia Magrin|juliamagrinpsi|t|
Marcelly Linhares|mar.marcelly|p|Sydney
Samuel Abner|samuabner|p|Brisbane
Débora Afonso|debwora|p|Brisbane
Patricia Oguido|patriciaoguido|p|
Karla Westphal|karlawestphal|t|Gold Coast
Lorranna Diniz|lorrannadiniz|p|Brisbane
Tatine Sodré|tatine.sodre|p|Gold Coast
Ellen Oliveira|ellen_oliveiraoficial|p|Gold Coast
Alan Felipe|alanfelipepersonal|p|Gold Coast
Pipo Santos|pipo_sant0s|tv|
Andreia Barbosa|andreia_.barbosa|p|
Bruna Ferreira|brunagrottoo|p|
Jadi Aporta|jadiaporta|p|
Cindy de Jesus|cindy_jesus_|p|Sydney
Marcella Graça|marcellago_|p|Gold Coast
Mari Miura|marimiura|p|
Marcia Ventura|eaemarcinha|p|Sydney
Raquel Lino|raaquellino|p|
Milane Melo|milanemel|p|
Juliana Gomes|julianagomesrealestate|t|Gold Coast
Aninha Pires|aninhatpires|p|Gold Coast
Hugo Maciel|hugo.australia|p|
Vandressa Correa|vandressacorrea|p|Gold Coast
Carla Vasconcelos|carlinhadjv|p|
Roberta Vital|roo_vital|t|Brisbane
Julho Paredes|julhoparedes|p|
Tami Souza|soutamisouza|p|
Júlia Cunha|julialcunha|p|
Jessica Diniz|jessicadiniz.br|p|
Joyce Nogueira Santuchi|joyce_ns___|p|Sydney
Thais|thais.phd|p|Sydney
Giullia Requena|giulliarequena|p|
Maria Fernanda|by.maria_fernanda|p|
Danilo Sabino|danilo_sabino_prestes|p|
Mara Graziele|mara_graziele|p|
Leka Silvestre|lekasilvestre|p|Brasil
Mayara Proença|mayaraproenca|p|Sydney
Mirella Smidt|mirellasmidt|p|Brisbane
Marceli Picanço|maapicanco|p|Brasil
Richard Fernandes|riifer|p|Brisbane
Isadora van Bellen|isavanbellen|p|Brasil
Nicole Hemp|nicolehemp|p|Brasil
Lorena Cabral Denegredo|lorenacabralld|p|
Mirella Jeckel|mijeckel|p|Gold Coast
Malu|maluzezz|p|Brasil
Aurilene Siqueira|aurisiqueira|p|Brisbane
Mariana Gabriela|marianagabrielamg|p|Brisbane
Jéssica Silva|_jessicasilvabeauty_|t|Brisbane
Laura Curzel|curzel_|p|Sydney
Robert Moreira|robertmoreiraaa|p|Colac
Maria Laura|mlaura.vito|p|Sydney
Vinicius Paixão|vinipx33|p|Brisbane
Anderson Pedro|andersonpedr|p|Melbourne
Alex Santos|alex_ssantos_|p|
Camila de Moraes|moraes.cami|p|
Malu Carnevali|moonlu00c|p|
Nataly Rocha|nataly.mr|p|Brisbane
Myere Maia|myeremaia|p|
Gio Oliveira|voagio|t|
Mara Cruz|bymara_cruz|p|Melbourne
Tássia e Victor|lost.somewhere.vlog|v|
Kellen Berkembrock|kberkembrock|p|
Dahi Kaminski|dahi_kaminski|p|
Kemilyn Bianca|kemilynbianca|p|
Victor Araujo|2victor|p|
Lorenna Christina|lorennachristna|p|Sydney
Caroline Groom|carollgroom|p|
Giovanna Rodrigues|giiharodrigues|p|Sydney
Amanda Cantinelli Paiva|acantinelli|p|
Elisa Pimenta|elisapimenta|p|Gold Coast
Rafaela Carvalho|rafacarvalhoa|p|Sydney
Sabrina Stelita|sastelita|p|
Inês Mendes|piniimendes|p|
Leila Azevedo|nazevedoleila|p|
Jacky Laranjeira|jackylaranjeira|p|
Kherem Carvalho|kheremcarvalho|p|Sydney
Madu Medeiros|_medeirosmadu|p|
Sabrina P|sabrinapelegr|p|Sydney
Ingrid Oliveira|ingrid.orc|p|
Michele Vieira|mivieiraac|p|
Brisa|brisadjj|p|Gold Coast
Katt|cestkatt|p|Gold Coast
Elisa Monteiro|elisamadeit|p|Brisbane
Alan Noce|noce.br|p|Sydney
Bia e Victor|doisbilhetes|p|Sydney
Mariana Cristina Pana|marianapana|p|
Bruna Raquel Marques|marquess_bruna|p|
Luana Jones|luanamjones|d|
Marcos Vinicius|mdimarcos__|d|
Guilherme Alvez|guialvez|p|Brisbane
Gabriela Rausch|rauschgabriela|p|
Tiago Brant|tiagobrant|p|Gold Coast
Júlia e Vinícius|ninizampieri|p|Gold Coast
Michelle Santos|michellesantos.picorelli|p|Brisbane
Michelle Lemos|michele.cl|p|Gold Coast
Sofia Calvet Miagostovich|sofia.calvet|p|Gold Coast
Nycole Silvestre|ny_silvestre|p|Gold Coast
João Carmo|jao_jaopedro|p|Gold Coast
Ana Scanavachi|anascanavachi|p|Gold Coast
Aly Schneider|alydenes.digital|t|
Laura Roiz|icp_laura|p|Brisbane
Louise|louise.eduholdings|p|Brisbane
Bárbara Souza|bnrsouzaa|p|Brisbane
Luíza Salau Marodin|luiza_marodin|p|
Viviane Antunes|vivitaantunes|p|Perth
Tiago Lima Santos|tiago_tuca12|p|Perth
Wilsinho Torres|wilsinhotorres|p|Perth
Cintia Antunes|ciantunes|p|Perth
Leandro Macedo|lemaomacedo|p|Perth
Carol Caiafa|carol_caiafa|p|
Fernanda Maia|fernandamaia.migration|p|
Vivi|australia.vivi|p|
Bruna Secco|brusecco|p|Brisbane
Vaneska Albuquerque|souvaneska|p|
Paulo Rangel|_rangelnobre|p|
Eduarda Alessi|duda_alessi|p|
Mariane Rossini|mariane.rossini|p|Perth
Guilherme Robusti|guirobusti|p|
Sandro Pierozzi|gotartaruguinha|p|
Rafael Lino|rafaellino.jpeg|p|
Ana Laura D’Amorim|analauradamorim|p|
Giovanna Savazo|gigi_savazo|p|
Daniel Sita|danielsita|p|Sydney
Aline Freitas|alinefreitas.coach|p|Sydney
Marcela Cota|marcelacotam|p|Sydney
Camila Sayeg|camila.sayegespindola|p|Gold Coast
Adonay Pachoute|adonay_pachoute|p|Sydney
Andrezza Oliveira|andrezzaoliveirab|p|Sydney
Érica De Freitas|erica_auseducation|p|Sydney
Oscar Codoceo|codychile|p|Gold Coast
Vitoria Xavier|vivinaustralia|p|
Flávia Rezende|flavikaa|p|Melbourne
Kelly Arruda|_kellyarruda|p|
Aline Almeida|aline.almeida_edu|p|
Tamara Oliveira|tamaraooliveir|p|
Joane|joane_1219|p|Melbourne
Larissa Cristine|lahcri|p|
Ana M. Fraga|aninhafraga|p|
Caio Oltado|caiooltado|p|Gold Coast
Klara Schaffer Carbone|klaraschafferc|p|Gold Coast
Orestes Mendonça|byorestes|p|Sydney
Laura Bohrer|laursowz|p|
Aline Rocha|__alinerocha___|p|
Heloá Felino|heloafelino|p|Gold Coast
Valentina Machado|tinamachadow|p|
Gabriela Felino de Barcellos|gabifelino|p|Gold Coast
Angelo Monteiro Gomes|lilangelog|p|
Douglas Sobierai|douglassobierai|p|Melbourne
Klara Schaffer Carbone e Caio Oltado|viagempelalente|v|Gold Coast
Laura Nunes|n.s_laura|p|Brisbane
Giovanna Camargo|giicr|p|
Ana Carolina Sayama|anasayama|p|
Anna Julia Costa|annajuc|v|Brisbane
Rogger William|rogger_that_|p|Sydney
Alexandre de Pedro|alepedro_|p|
Marcelo Lusardo|nsfa_br|p|
Camila Millis|camilamillis|p|
Gustavo Carvalho Vieira|gustavoo_vieraa|p|
Nathália Marques|marquesnathii2|p|
Katiana Monticelli|kamonticelli|p|Adelaide
Priscila Dalben|priidalben|p|
Luciana Borges|luciana_futebol_coach|t|Adelaide
Paula Dansa|pauladansa_|dv|Adelaide
Luiz Dall'Agnol|luiz.adl_|p|Adelaide
Larissa Curtarello|larissacurtarello|p|Sydney
Thaís Yumi|thaa_yumi|p|
Tiago Martins Vieira|tiago_hellomigration|p|
Isadora Buzo|isadorabuzo|p|
Paula Lima|paulaliima_|p|Gold Coast
Marcela Figu|marcelafigu|p|
Thaila Torquato|_thailaa|p|
Bárbara Souza|barbara_dsouza|p|
Thays Silva|thayssilva10|p|Brisbane
Sara Maria|saramariapb|p|
Vanessa Marin Arbelaez|vanessamarinarbelaez|p|Sydney
Lívia Amaral|liviaaamaral|p|Gold Coast
Bruna Figueiredo|brunamaislegal|p|Sydney
Renata Gomes|renatta_gomez22|p|
Lia|liaexplora|p|
Fabi Pereira|fabi.nutritionist.naturopath|t|
Luciana Lang|lucianalinkstudy|p|
Fernanda Moraes|ferreirafmoraes|p|
Derek|estradasdechao|p|Gold Coast
José Bittar|bittarpelomundo|p|
Mariana Lopes|marianallopes_|p|
Lucas Di Mothe|lucasdimothe|p|Gold Coast
Raiza Vaz|araizavaz|p|Sydney
Liliane Justino|liliane_justino|p|Sydney
Júlia Canabarro Fernandes|juliacanabarrro|p|
Mariana Conzatti|maconzatti|p|
Nathalie Santana|nathaliesantanafisio|p|
Fernanda Mayumi|ferr_mayumi|p|
Isabella Reis Abreu|isareis_abreu|p|Sydney
Cauê Tamião|cauetamiao|p|Gold Coast
Tati Baumjohann|tatibaumjohann|p|Sydney
Yanka|oi_yanka|p|Gold Coast
Tiago Barbosa|tiagoexplora|p|
Artur Sperb|artur.sperb|p|Brisbane
Luana Duart Jordani|luanajordani|p|Brisbane
Leonardo Lucchese|leo_lucchese|p|Sydney
Vitoria Ramos|vickramosss|p|Sydney
Lauana Mariano|lauanamariano|p|
Nathalia Teixeira|teixeirarnat_|p|Brisbane
Laura Irigoyen|turista.life|p|Brasil
Aline Sales|alinesallesvet|p|
Julia Martins|xumartins|p|Sydney
Laady Costa|laady_costa|p|Sydney
Mille Menezes|millesmenezes|p|
Larissa Francisco|larifraan|p|Brisbane
Wallace Barbosa|itswallacenatan|p|Brisbane
Michelle Souza|michellesouzarp|p|Brisbane
Stephanie Moreira|_teachersteph|p|Brisbane
Eduarda Aguiar|eduardaaguiar|p|
Renata Kempfer Bastos|rekempfer|p|
Maria Eduarda|ddudaonofre|p|
Michelle Cheng|miicheng|p|Sydney
Larissa Baselli|laribb|p|
Stephanie Moreira|teniemoreira|p|Brisbane
Nanda e Marenrique|two.mates|p|Sydney
Lígia e Ulisses|vamosfugirblog|v|Brasil
Juliana Castro|ju_castro_|p|Brisbane
Luiza Ceresa|luceresa|p|Sydney
Louise Massoni|louisemassoni|p|Gold Coast
Ellen Kipper|ellenkipper|p|Sydney
Jenny Salles|jennysallesmusic|p|
Rafael Menon|rafaelmenon|p|Cairns
Mariana Cuder|macuder|d|Sydney
Denise Kayan|denise.kayan|p||au
Taís Lobianco Mansur|taismansur|p|Gold Coast
Thais Coelho|dra.thaiscoelho_|v|Brisbane
Gleyce-anne Almeida|gleyceannee|p|Brisbane
Lucas Marshall|lucas.costa10|p|Brisbane
Wesley Rosa|wesleypsrosa|p|Brisbane
Rafael Rachid|rachidrc|p|Brisbane
Vitor|vitorhs|p|Brisbane
Paulo Ribeiro Junior|paulcjunior|p|Brisbane
Dani Schneider|australionautas|dv|Brisbane
Erick Gent|erickgent|d|Brisbane
André Borges|pianaaustralia|h|Brisbane
Beatriz Cepeda e Thiago Noro|sonhandoeviajando|dv|Brisbane
Dany e Lucas|ocasalnagringa|dv|Gold Coast
Beatriz Bastos|_biabastos|dhv|Gold Coast
Rodrigo|fazerasmalas|dv|Gold Coast
Scheylla Pinheiro|scheyllap|v|Gold Coast
Gabriela Lima|gabrielalimaeu|dt|Sydney
Gregório|euvoucomgreg|dv|Sydney
Paolla Machado|paollarmm|d|Sydney
Steph|canalaustralia|dv|Sydney
Daniel Ferreira Barbosa|canguruber|tv|Sydney
Erika Wilson|erikanaaustralia|hv|Sydney
Isabelli Marino|isabelli.marino|v|Gold Coast
Diego e Edgar|aqui.na.australia|dt|Perth
Débora Compri|allstraliaparatodos|dv|Perth
Bruno Massarenti|brunos.massa|dt|Perth
Bruna Karine|brunaksc|dv|Melbourne
Bruna Costa|bucacosta|dh|Gold Coast
Caroline Maruzi|carolinemaruzi|dv|Sunshine Coast
Igor Fraga|boraviajaraus|d|
Leti Calazans|teajudocomtudo|d|Adelaide
Liane Peixoto|lianepeixoto|d|
Lu|meninadear|d|Sydney
Magali Molinari|magalimolinari_|d|Wodonga
Michelle Helou|amichellehelou|dt|Melbourne
My First Job Australia|myfirstjobaustralia|dt|Melbourne
Priscila Werneck|oiaustralia|d|Adelaide
Raul Engel|raul_engel|t|Gold Coast
Thainan Brito|thainanb|tv|Sydney
Victor Nobre|viictorrnobre|d|Perth
Zé na Austrália|ze_na_australia|dv|
Marcelo Fortkamp|eumediconaaustralia|t|Gold Coast
Keila Mayara Peixoto|keilamayara|d|
Gio Da Vinci|giodvinci|h|Gold Coast
Carol Aloka|alokacarol|h|Sydney
Silvia Medina|silviamedinatravel|d|Sydney
Gi Sperotto|gisperottodaily|v|Gold Coast
Luísa Pires|luisapire.s|v|Gold Coast
Papo Reto Austrália|paporetoaustralia|d|
Henny e Daniel|casalnaaustralia|d|Sydney
Rodri|_homebrand|p|Gold Coast
Mari Diwo|maridiwo|p|Gold Coast
Nina|ninaqk|p|Gold Coast
Kamily Sirqueira|kamilysirqueira|dt|Sydney
Carolina Santos|carolinaschimidt|p|Sydney
Duda Olinto|duda.olinto|p|Sydney
Evelyn Bodden Forbes|eveforbes|p|Sydney
Izabela Fernandes|belafernandesfs|p|Sydney
Lígia Ligeira|ligialigeira|p|Sydney
Lorena Besighini|lorenabesighini|p|Sydney
Luane dos Reis|luuh_dosreis|p|Sydney
Pablyne Fernandes|pablynefernands|p|Sydney
Stephani Landim|stephanilandim|p|Sydney
Wesley Senna|wesleysenna|p|Sydney
Valeriana Leite|valerianaleite|p|Melbourne
Poliana Figueiredo|polifigueired0|v|Broome
Kaique Gomes|kaiqueabroad|dt|Sydney
Lindomar Souza|oibarista|t|Adelaide
Amanda Sanches|amandioka|p|Gold Coast
Adisson Aires|adissonaires|p|Broome
Ana Ledesma|ana_ledesma|p|Sunshine Coast
Kauria Santos|_kauria|p|
Nanda Fabiane|a.jornanda|p|
Babi Domingos|befluentanywhere|p|
Marcia Percival|marciapercival|p|
Isabela Côrtes|cortes_isabela|p|
Laísa Durães|laisa_duraess|p|
Rodrigo e Jessica Boni|afamiliaboni|p|Sunshine Coast
Diandra Brandalise|diandrabrandalise|p|Gold Coast
Giovana Piunti|giipiunti1|p|Brasil
Guilherme|bolotagui|p|
Larissa Maxine|larissamaxine|p|
Milena Vieira|milenasjm|p|
Renan Rocha Marinho|rennan_roccha|p|
Malu Ribeiro|malu__ribeiro|p|Gold Coast
Ana Beatriz Ferreira|anab_|p|Gold Coast
Pétala Sossur|iam.petala|p|Gold Coast
Ana Laura|nutri.analauramandaji|p|Brisbane
Carolina Oliveira|carolinasoliveir|p|Brisbane
Láisa Oliveira|laisitaah_|p|Brisbane
Marina Zanoelo|marinazanoelo|p|Brisbane
Nathalia Brisa|nathaliabrisa|p|Brisbane
Nina Leonardi|ninaleonardi|p|Brisbane
Rayane|ray4n3|p|Brisbane
Vitória Cardoso|_vicard|p|Gold Coast
Daniela|dani.dpeng|p|Brisbane
Juliane Leite|thebighelper|d|Sydney
Clara Pires|aclaranointercambio|v|Sydney
Leticia Freitas|leticiainaustralia|dv|Sydney
Karine Dias|brasileiraemperth|dv|Perth
Brasileiros em Darwin|brasileirosemdarwin|d|Darwin
Alice Franco|alicecaf|dt|Albury
Ellen Lobato|ellenlobatooficial|t|Gold Coast
Je Garrido|eusouoje7|d|
Mário Zambon|mariozambon|dt|
Sheyla Salvalagio|sheylasalvalagio|d|Sydney
Tiago Trindade|tiagoondemand|dh|
Luiza|brasileiranaaustralia|dv|
Ana Clara Juliatto|anaclara.juliatto|p|Gold Coast
Alice Pansera|alicepansera|p|Sydney
Aline Holanda|alineholandax|p|Sydney
Edla Ucker|vivendo_em_melbourne|dt|Melbourne
Jéssica Monteiro|ajessicamonteiro|v|Melbourne
Aline na Gringa|itsa_line|v|Melbourne
Ponto Clara|pontoclara|h|Melbourne
Larissa Azevedo|hellowlari|h|Melbourne
Monize Buonamici|momvibes.official|v|Melbourne
Carol Prates|carolcprates|v|Melbourne
Léo Ricardo|leoricardo7|v|Melbourne
Denise Matos|denisematoscomedian|h|Melbourne
Cris e Jacob|os_perdineys|hv|Melbourne
Larissa|alaarirodrigues|tv|Melbourne
Nádia Rabelo|simplelife_aus|v|Melbourne
Natália e Lucas Lira|banguzandonaaustralia|dh|Brisbane
Mariana Holanda|bymariholanda|dv|Brisbane
Alfie|alfieeebr|h|Melbourne|au
Ella|paporooenglish|d||au
Madelyn|madalena_music_|v|Sydney|au
Jennifer Rocha|jeyjeyrocha|v|
Àli Costa|alifcosta|v|Cairns
Victoria Simoes|victoria.asimoes|p|
Pete Smissen|aussieenglish_|d|Ocean Grove|au
Mandy Pentland|mamdymoo|p|Brisbane|au
Hugo Groom|professoraustraliano|dh|Brasil|au
Christo Simmons|christofit.au|p|Sydney|au
Joyce Cezar|joyce.in.aus|d|Sydney
Jackie|cadeajackie|dv|Adelaide
Jana|myvisualroom|v|Sydney
Ellen Mayara|ellenmayara|p|
Nadia Melo|nadia_melo_|v|Melbourne
Isabela Mamede|isabelamamedee|v|Melbourne
Bê Marques|beh_mks|p|Sydney
Gabriela Lentisco|gabilentisco|p|Sydney
Laura Berghe|laaurao|p|Sydney
Náthali Cardoso|nati.scardoso|p|Sydney
Paula Guabiraba|guabiiraba|p|Sydney
Diego Condé|brasileiroemsydney|p|Sydney
Agatha Cidreira|agatha_cidreira|p|
Bruna Arlati|brunaarlati_|p|Sydney
Giulia Coelho|giu_coelho|p|
Nathalia Bryk|natbryk|p|
Sofia Cosme|sofiacosmesilveira|p|
Bia Fontenelle|bia_fontenelle|p|Brisbane
João Paulo Peroto|jp_peroto|p|Perth
Malu Fernandes|whois_malu|p|
Thiago Morandini|thi.morandini|t|Brisbane
Clara Camille|nutriclaracamille_|t|Brisbane
Camilly Souza|camllysouza|p|Brisbane
Clara Castilho|claracastt|p|
Dani Molina|djdanimolina|p|Gold Coast
Fernanda Matias|fehmattias|p|Brisbane
Kauany Rochinheski|kaurochi|v|Brisbane
Marcela Henrique|maah_hoc|p|Brisbane
Le Alves|lealvesa|p|
Débora Benedito|debora_benedito|p|Brisbane
Shaianne Soutto|imshaaysoutto_|p|Brisbane
Gustavo Jussiani|gustavojussiani_|p|Brisbane
Hemmilly Dechering|hemmillydechering|p|Brisbane
Stefany Dal'Molin|stefanydalmolin|p|Brisbane
Guilherme Rocha|_gsrocha|p|Brisbane
Luciana Couto|lu_couto|p|Brisbane
Giovanna Travain|giotravain|p|Brisbane
Hannya Dechering|h.dechering|p|Brisbane
Thaíse Sanson|thaisesanson|p|Brisbane
Mariana Belinato|marianabelinato|p|Brisbane
Augusto Correia|gutonaaustralia|dv|Sydney
Rebeca Sendin|becasendin|v|Perth
Fê Siqueira|fefesiqueiraa|dt|Sydney
Renata Queiroga|renataqueiroga.co|dv|
Ligia Calmon|ligiacalmon|dt|
Thiago Borrelli|thiagoborrelli|t|
Rafa Bonsfield|goldvibes.au|d|Gold Coast
Leonardo Caetano|lelecomentalizei|dv|Brasil
Mari Vasconcelos|maribvascon|d|Sunshine Coast
Brenda|passaportedabren|v|Brisbane
Gabriela Barreto|gabinsbarreto|v|Gold Coast
Nicole Hernandez|niihhernandez|p|Gold Coast
Thiago Deoti|deoteras|d|Brisbane
Paola Kohl|paola.kohl|p|
Gabriel e Victoria|ocasalsemraiz|dv|Gold Coast
Amanda Melito|amandamelito|p|Gold Coast
Sara Ribeiro|sararibeiro.c|v|Hobart
Beta Sellitti|betasellitti.au|v|Sydney
Bibi Purri|bibipurri_|v|Brasil
Jean Maiato|jeanmaiato|ht|Sydney
Babs Motta|babsmotta|v|Sydney
Stephany|nomadesincera|d|
Polyana Rodrigues|pooly_rodrigues|p|Melbourne
Ste Santana|stefany_santa|v|Perth
Lucas Miquilino|lucas_miquilino|hv|
Maialu Vidigal da Fonseca|maiavid|dv|Gold Coast
Ana e João|voo.adois|dv|Gold Coast
Matilde Ribeiro|matilde_ribeiro|v|Sydney
Laris|aussie.laris|v|Sydney
Anninha e Tommasi|rotalterada|v|Carnarvon
Cintia B Lemm|cintiablemm|t|Sydney
Amanda Salama|byamandasalama|v|Sydney
Thami|thami_zsewald|v|Perth
Felipe Fogaça|f_fogaca|d|Melbourne
Diários de Perth|diariosdeperth|hv|Perth
Lia La-Cava Martins|lialacava|v|
Andrea|diariodaprof_oz|v|Adelaide
Rafael|australizando.r|dv|
Anne|annesjourneys|d|Sydney
Malu Machado|maluinaustralia|d|
Viva na Austrália|vivanaaustralia|d|Sydney
Carlos Magno|issoeaustralia|dv|Sydney
Crônicas Gringas|cronicasgringas|v|Sydney
Kaique e Fernanda|casalabroad_|d|Sydney
Anelise Iupi|anenaaustralia|v|Sydney
Monique Queiroz|moniqueiirooz|v|Melbourne
Isabelle Abasso|isa.abasso|v|Adelaide
Sumaya Sbruzzi Boschetti|susbruzzi|v|Gold Coast
Tainá Conculatto|taiconculatto|p|Brisbane
Ella Carrera|ella_carrera_aus|v|Gold Coast
Iury Ramos|iuryramoss|d|Brisbane
Heitorzinho|heitorcardos0|p|Gold Coast
Thomas Edson|thomasedson_|d|Gold Coast
Gaúchos em Sydney|gauchosnaustralia_|d|Sydney
Clara Rezende|lalarezendee|p|Sydney
Luisa Campos|luisacamposr|v|Sydney
Gabriela|gabrielac.aus|v|
Aleska Servian|aleska.servian|t|Melbourne
Marcelo Gomide|marcelogomide_|p|Sydney
Laura Vidal|laurinhaa_bjj|p|Sydney
Lucas Lacerda|lucaslacerdajj|p|Sydney
Leandro Vialle|leandrovialle|v|Sunshine Coast
Bianca Ribeiro|biancah.ribeiro|p|Brisbane
Helo Oliveira|heloo.oz|dv|Gold Coast
Speka Tudo|spekatudo|d|Sydney
Gabriella do Valle|gabrielladovalle.psinoexterior|t|
Kah|kaaa_ff|v|Hobart
Bee Furtado|beefurtado_|t|Sydney
Hugo Araya|hugoaraya._|p|Sydney
Giulia Sampogna|giuviajante|v|
Leonardo na Austrália|leo.fromrio|dv|
Eduarda Rubel|daily.eduardarubel|v|
Karine|karinefromkbake|p|Sydney
Ketlin Ariani|ketlinariani|d|
Papo Calcinha Austrália|papocalcinhaaus|d|Sydney
Mineiro na Austrália|mineironaustralia|dt|
Fernanda de Barros|ferbarros.aqui|t|Sydney
Casal Aussie|casalaussie|v|Brisbane
Thalita Tatis|thalitatis|v|Gold Coast
Leticia Bruna Oliveira Prado|leticiapradoofficial|p|`;

/* Cidades: nome, código do aeroporto, longitude, latitude */
const CITIES=[["Brisbane","BNE",153.03,-27.47],["Gold Coast","OOL",153.40,-28.02],["Sunshine Coast","MCY",153.07,-26.65],["Sydney","SYD",151.21,-33.87],["Melbourne","MEL",144.96,-37.81],["Perth","PER",115.86,-31.95],["Adelaide","ADL",138.60,-34.93],["Canberra","CBR",149.13,-35.28],["Hobart","HBA",147.33,-42.88],["Darwin","DRW",130.84,-12.46],["Cairns","CNS",145.77,-16.92],["Townsville","TSV",146.80,-19.26],["Broome","BME",122.2,-17.96],["Carnarvon","CVQ",113.66,-24.88],["Ocean Grove","AVV",144.52,-38.26],["Colac","AVV",143.58,-38.34],["Byron Bay","BNK",153.61,-28.64],["Albury","ABX",146.92,-36.08],["Wodonga","ABX",146.89,-36.12],["Tasmânia","TAS",146.5,-42.0],["Interior","RGN",null,null],["Brasil","BRA",null,null]];

const AGENCIES_RAW=`Egali|egali_baseaustralia|345|2
Central de Intercâmbio (CI)|ci|283|0
Student Travel Bureau (STB)|stb_brasil|200|2
EF Education First|efbrasil|191|0
Intercâmbio no Exterior|ieintercambio|165|0
Experimento|experimento|125|0
Travel Mate|travelmateintercambio|87.1|0
Mundial Vistos|mundialvistos|57.2|0
Bee Education|beeducationintercambio|54.9|0
Intercultural|interculturalbr|45.5|0
Roda Mundo|rodamundo|38|0
HiBonjour|hibonjourtravel|37.7|0
Tagarela|tagarela_aus|33.6|2
Fluencypass|fluencypass|32.6|0
Trinity|trinityintercambio|28.3|0
Spiible Brasil|spiiblebr|25.5|2
WEST 1|west1_intercambio|25.4|2
AFS Intercultura|afsbra|21.6|0
BTB|btbintercambios|21|0
Águia|aguiaintercambios|18.3|0
CaliCultural|calicultural|18.2|0
Wide|wideintercambio|16.4|0
Trust|trustviagensintercambios|16.3|0
Information Planet|informationplanet|16|2
Via Mundo|viamundointercambio|15.4|0
Academia de Intercâmbio|academia_de_intercambio|14.9|0
Go Ahead|goaheadintercambios|14.2|0
Bil|bilintercambios|14|0
Day One|dayoneintercambios|13.7|0
Wanderlust|wintercambios|13.5|0
Australian Centre|australiancentreintercambio|13.4|2
Trip Study|tripstudy|11.8|1
OK Intercâmbio|okintercambio|11|0
Education Way|educationway.au|10.7|1
Hello Study|hellostudy|10.6|0
CCI Brasil|ccibrasil|9.3|0
FYI|fyiintercambios|8.6|0
Link Study|linkstudy_intercambio|8.4|1
ePlanet|eplanetintercambio|8.3|0
Optima|optimaintercambio|7.7|0
Expert Education|experteducationbr|7.5|2
Mundo4U|mundo4u|7.4|0
Muss|mussintercambio|7.3|2
S7|s7intercambio|7|0
Yázigi Travel|yazigitravel|7|0
One Way|oneway.intercambio|6.8|1
Grow Up|growupintercambios|6.3|0
GX|viajecomagx|6.2|0
360 Degree Agency|360degree.agency|5.7|1
Destino Certo|destinocertointercambios|5|0
Connection Flow|cf_intercambios|4.8|1
International Schools|internationalschools|4.6|0
Just|justintercambiosoficial|4.4|0
English Experience|eeintercambios|4.2|0
Intercâmbio Austrália|intercambioaustraliaoficial|3.9|1
Mundial Intercâmbio|mundialintercambio|3.8|0
Conte|conteintercambio|3.7|0
Connection Brasil|connectionbrasil_|3.6|2
Easy|easyintercambio.oficial|3.6|0
Intervip|intervipintercambios|3.1|0
Yooz Study|yoozstudy|3.1|1
Just Go|justgoagency.br|3|0
ICCE Intercâmbio|icceintercambio|2.7|0
Be Easy|soubeeasy|2.2|0
Bravo Migration|bravomigration|2|2
Choice|choiceintercambio|2|1
Aulicino|aulicinoturismo.intercambio|1.9|0
Education Downunder|educationdownunder|1.6|2
2U Study|2ustudy.au|1.2|1
First One Edu|firstonebrazil|1.1|1
Accent|accent.australia|1|1
SOL Edu|soledubrasil|0|2
Follow Us|followusintercambiotravel|0|0
Like Global|like.global|0|1
Space Intercâmbio|spaceintercambio|0|0`;

const APPS=[
 ["Governo e documentos",[
  ["myGov","Portal único (ATO, Medicare, Centrelink)","https://my.gov.au/"],
  ["myID","Identidade digital do governo","https://www.myid.gov.au/"],
  ["ATO","TFN e tax return","https://www.ato.gov.au/"],
  ["Home Affairs","Vistos e imigração","https://immi.homeaffairs.gov.au/"],
  ["VEVO","Consultar seu visto","https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions"],
  ["Services Australia","Centrelink, Medicare, pagamentos","https://www.servicesaustralia.gov.au/"],
  ["PPSR","Consulta de carro usado","https://www.ppsr.gov.au/"],
  ["ABN","Registro grátis para trabalhar por conta","https://business.gov.au/registrations/register-for-an-australian-business-number-abn"],
  ["TIS National","Intérprete grátis","https://www.tisnational.gov.au/"],
  ["Scamwatch","Alertas de golpes","https://www.scamwatch.gov.au/"],
  ["Embaixada da Austrália no Brasil","Informações em português","https://brazil.embassy.gov.au/brasportuguese/home.html"]]],
 ["Estudo",[
  ["Study Australia","Portal oficial do estudante","https://www.studyaustralia.gov.au/en"],
  ["Custo de vida","Calculadora oficial","https://costofliving.studyaustralia.gov.au/"],
  ["CRICOS","Conferir se a escola e o curso são registrados","https://cricos.education.gov.au/"],
  ["Study Queensland","Estudar em QLD","https://www.studyqueensland.qld.gov.au/"],
  ["Study NSW","Estudar em Sydney e NSW","https://www.study.nsw.gov.au/"],
  ["Study Melbourne","Estudar em Victoria","https://www.studymelbourne.vic.gov.au/"],
  ["StudyPerth","Estudar em Perth","https://www.studyperth.com.au/"],
  ["StudyAdelaide","Estudar em Adelaide","https://studyadelaide.com/"],
  ["Insider Guides","Guias práticos","https://insiderguides.com.au/"]]],
 ["Moradia",[
  ["Flatmates","Quartos e colegas de casa","https://flatmates.com.au/"],
  ["Flatmate Finders","Quartos e colegas de casa","https://www.flatmatefinders.com.au/"],
  ["Gumtree","Quartos, móveis, carros","https://www.gumtree.com.au/"],
  ["realestate.com.au","Imóveis para alugar","https://www.realestate.com.au/"],
  ["Domain","Imóveis para alugar","https://www.domain.com.au/"],
  ["Rent.com.au","Imóveis para alugar","https://www.rent.com.au/"],
  ["Scape","Moradia estudantil","https://www.scape.com.au/"],
  ["UniLodge","Moradia estudantil","https://www.unilodge.com.au/"],
  ["Yugo","Moradia estudantil","https://yugo.com/en-gb/global/australia"]]],
 ["Emprego",[
  ["Seek","Maior site de vagas","https://www.seek.com.au/"],
  ["Indeed","Agregador de vagas","https://au.indeed.com/"],
  ["Jora","Agregador de vagas","https://au.jora.com/"],
  ["LinkedIn","Rede profissional","https://www.linkedin.com/jobs/"],
  ["Airtasker","Serviços avulsos e bicos","https://www.airtasker.com/au/"],
  ["Workforce Australia","Vagas do governo","https://www.workforceaustralia.gov.au/individuals/jobs/"],
  ["APS Jobs","Serviço público","https://www.apsjobs.gov.au/"],
  ["Prosple","Recém-formados","https://au.prosple.com/"],
  ["Hays","Recrutamento","https://www.hays.com.au/"],
  ["Glassdoor","Avaliações de empresas e salários","https://www.glassdoor.com.au/"],
  ["EthicalJobs","Vagas em ONGs e causas sociais","https://www.ethicaljobs.com.au/"],
  ["Fair Work","Salários e direitos","https://www.fairwork.gov.au/"]]],
 ["Bancos e dinheiro",[
  ["CommBank","Maior banco do país","https://www.commbank.com.au/"],
  ["NAB","Um dos quatro grandes","https://www.nab.com.au/"],
  ["Westpac","Um dos quatro grandes","https://www.westpac.com.au/"],
  ["ANZ","Um dos quatro grandes","https://www.anz.com.au/"],
  ["Wise","Transferir entre Brasil e Austrália","https://wise.com/"],
  ["Revolut","Conta digital e câmbio","https://www.revolut.com/en-AU/"],
  ["Nomad","Conta em dólar para brasileiros","https://www.nomadglobal.com/"],
  ["Avenue","Investir no exterior","https://avenue.us/"]]],
 ["Transporte",[
  ["Opal","Sydney e NSW","https://transportnsw.info/tickets-fares/opal"],
  ["PTV","Melbourne e Victoria","https://www.ptv.vic.gov.au/"],
  ["Translink","Sudeste de Queensland","https://translink.com.au/"],
  ["Transperth","Perth","https://www.transperth.wa.gov.au/"],
  ["Adelaide Metro","Adelaide","https://www.adelaidemetro.com.au/"],
  ["Transport Canberra","Canberra","https://www.transport.act.gov.au/"],
  ["Metro Tasmania","Hobart","https://www.metrotas.com.au/"],
  ["Uber","Carro por aplicativo","https://www.uber.com/au/"],
  ["DiDi","Carro por aplicativo","https://web.didiglobal.com/au/"],
  ["13cabs","Táxi","https://www.13cabs.com.au/"],
  ["EasyPark","Estacionamento","https://www.easypark.com/en-au"],
  ["PetrolSpy","Combustível mais barato","https://petrolspy.com.au/"]]],
 ["Comida e economia",[
  ["Uber Eats","Entrega de comida","https://www.ubereats.com/au"],
  ["DoorDash","Entrega de comida","https://www.doordash.com/en-AU"],
  ["EatClub","Descontos em restaurantes","https://eatclub.com.au/"],
  ["ShopBack","Cashback em compras","https://www.shopback.com.au/"],
  ["Half Price","Promoções de supermercado","https://apps.apple.com/au/app/half-price-grocery-deals/id1453645622"],
  ["Everyday Rewards","Pontos e descontos na Woolworths e parceiros","https://www.everyday.com.au/"],
  ["Flybuys","Pontos e descontos na Coles e parceiros","https://www.flybuys.com.au/"]]],
 ["Saúde",[
  ["HealthEngine","Médico, dentista, exames","https://healthengine.com.au/"],
  ["HotDoc","Consulta com GP","https://www.hotdoc.com.au/"],
  ["Healthdirect","Orientação 24 h","https://www.healthdirect.gov.au/"],
  ["Sonder","Apoio de saúde, segurança e bem-estar 24 h","https://sonder.io/"]]],
 ["Viagem e tempo",[
  ["WikiCamps","Campings e paradas","https://wikicamps.com.au/"],
  ["CamperMate","Campings, banheiros, postos","https://campermate.com/"],
  ["BOM","Previsão oficial","https://www.bom.gov.au/"],
  ["Weatherzone","Previsão do tempo","https://www.weatherzone.com.au/"],
  ["Australia.com","Turismo oficial","https://www.australia.com/"],
  ["GoldCoaster","Histórias, gente e cultura da Gold Coast","https://goldcoaster.com.au/"]]],
 ["Comunidade brasileira e consulado",[
  ["ABRISA","Associação brasileira em Melbourne","https://abrisa.org.au"],
  ["Canguaru","Guia de comida, eventos e serviços brasileiros","https://canguaru.com.au/"],
  ["Bentevi","Mapa de negócios brasileiros","https://bentevi.com.au/"],
  ["Consulado-Geral do Brasil em Sydney","Passaporte, procurações e registros","https://www.gov.br/mre/pt-br/consulado-sydney"],
  ["e-consular Sydney","Agendar serviços consulares","https://ec-sydney.itamaraty.gov.br/"],
  ["Cônsules honorários do Brasil","Contatos em outras capitais","https://www.gov.br/mre/pt-br/consulado-sydney/quem_somos/consules-honorarias-1/consules-honorarias"],
  ["Embaixada do Brasil em Camberra","Representação do Brasil na Austrália","https://www.gov.br/mre/pt-br/embaixada-camberra"],
  ["Portal Consular","Guia do Itamaraty para quem vai","https://www.gov.br/mre/pt-br/assuntos/portal-consular"],
  ["SBS em Português","Notícias e podcasts em português","https://www.sbs.com.au/language/portuguese/pt"]]],
 ["Blogs brasileiros",[
  ["Austrália Para Todos","Dicas de quem mora na Austrália","https://australiaparatodos.wordpress.com/"],
  ["Rota do Canguru","Viagem e vida","https://rotadocanguru.com.br/"],
  ["Vamos Fugir","Viagem e vida","https://vamosfugir.net.br/"],
  ["Blog da Tagarela","Austrália","https://tagarela.com.au/"],
  ["Falando de Austrália","Blog da Egali","https://www.egali.com.br/blog/local/australia/"]]]
];

/* ================= UTIL ================= */
const $=id=>document.getElementById(id);
const on=(id,ev,fn)=>{const e=$(id);if(e)e.addEventListener(ev,fn)};
const val=id=>{const e=$(id);return e?e.value.trim():""};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const ig=h=>"https://www.instagram.com/"+h+"/";
const cityCode=Object.fromEntries(CITIES.map(c=>[c[0],c[1]]));
const creators=CREATORS_RAW.trim().split("\n").map(l=>{const[n,h,t,c,o]=l.split("|");return{name:n,handle:h,types:t.split(""),city:(c||"").trim(),au:(o||"").trim()==="au",casal:/\s(e|&)\s/.test(n)||/^Casal\b/.test(n)}})
  .sort((a,b)=>a.name.localeCompare(b.name,"pt"));
const agencies=AGENCIES_RAW.trim().split("\n").map(l=>{const[n,h,f,b]=l.split("|");return{name:n,handle:h,f:+f,b:+b||0}});
const nApps=APPS.reduce((s,c)=>s+c[1].length,0);


/* ================= IDIOMA / LANGUAGE ================= */
const I18N={};
const APPS_EN={"Histórias, gente e cultura da Gold Coast": "Stories, people and culture of the Gold Coast", "Pontos e descontos na Woolworths e parceiros": "Points and discounts at Woolworths and partners", "Pontos e descontos na Coles e parceiros": "Points and discounts at Coles and partners", "Apoio de saúde, segurança e bem-estar 24 h": "24/7 health, safety and wellbeing support", "Avaliações de empresas e salários": "Company reviews and salaries", "Vagas em ONGs e causas sociais": "Jobs in non-profits and social causes", "Governo e documentos": "Government and documents", "Estudo": "Study", "Moradia": "Housing", "Emprego": "Jobs", "Bancos e dinheiro": "Banking and money", "Transporte": "Transport", "Comida e economia": "Food and savings", "Saúde": "Health", "Viagem e tempo": "Travel and weather", "Blogs brasileiros": "Brazilian blogs (in Portuguese)", "Portal único (ATO, Medicare, Centrelink)": "One portal for the ATO, Medicare and Centrelink", "Identidade digital do governo": "The government's digital ID", "TFN e tax return": "TFN and tax returns", "Vistos e imigração": "Visas and immigration", "Consultar seu visto": "Check your visa", "Centrelink, Medicare, pagamentos": "Centrelink, Medicare and payments", "Consulta de carro usado": "Used car history check", "Informações em português": "Information in Portuguese", "Portal oficial do estudante": "Official student portal", "Calculadora oficial": "Official calculator", "Estudar em QLD": "Study in QLD", "Estudar em Sydney e NSW": "Study in Sydney and NSW", "Estudar em Victoria": "Study in Victoria", "Estudar em Perth": "Study in Perth", "Estudar em Adelaide": "Study in Adelaide", "Guias práticos": "Practical guides", "Quartos e colegas de casa": "Rooms and flatmates", "Quartos, móveis, carros": "Rooms, furniture, cars", "Imóveis para alugar": "Rentals", "Moradia estudantil": "Student accommodation", "Maior site de vagas": "Australia's biggest job site", "Agregador de vagas": "Job aggregator", "Rede profissional": "Professional network", "Serviços avulsos e bicos": "Odd jobs and side gigs", "Vagas do governo": "Government job board", "Serviço público": "Public service jobs", "Recém-formados": "Graduate jobs", "Recrutamento": "Recruitment", "Salários e direitos": "Pay and workplace rights", "Maior banco do país": "The country's biggest bank", "Um dos quatro grandes": "One of the big four", "Transferir entre Brasil e Austrália": "Transfers between Brazil and Australia", "Conta digital e câmbio": "Digital account and currency exchange", "Conta em dólar para brasileiros": "US dollar account for Brazilians", "Investir no exterior": "Investing overseas", "Sydney e NSW": "Sydney and NSW", "Melbourne e Victoria": "Melbourne and Victoria", "Sudeste de Queensland": "South East Queensland", "Carro por aplicativo": "Rideshare", "Táxi": "Taxis", "Estacionamento": "Parking", "Combustível mais barato": "Cheapest fuel nearby", "Entrega de comida": "Food delivery", "Descontos em restaurantes": "Restaurant discounts", "Cashback em compras": "Cashback on purchases", "Promoções de supermercado": "Supermarket specials", "Médico, dentista, exames": "GPs, dentists and tests", "Consulta com GP": "Book a GP", "Orientação 24 h": "24/7 health advice", "Campings e paradas": "Campsites and rest stops", "Campings, banheiros, postos": "Campsites, toilets and servos", "Previsão oficial": "Official forecasts", "Previsão do tempo": "Weather forecasts", "Turismo oficial": "Official tourism site", "Dicas de quem mora na Austrália": "Tips from people living in Australia", "Viagem e vida": "Travel and life", "Austrália": "Australia", "Blog da Egali": "Egali's blog", "Embaixada da Austrália no Brasil": "Australian Embassy in Brazil", "Custo de vida": "Cost of living", "Registro grátis para trabalhar por conta": "Free registration to work for yourself", "Intérprete grátis": "Free interpreter", "Alertas de golpes": "Scam alerts", "Conferir se a escola e o curso são registrados": "Check that your school and course are registered", "Associação brasileira em Melbourne": "Brazilian association in Melbourne", "Guia de comida, eventos e serviços brasileiros": "Guide to Brazilian food, events and services", "Mapa de negócios brasileiros": "Map of Brazilian businesses", "Notícias e podcasts em português": "News and podcasts in Portuguese", "SBS em Português": "SBS Portuguese", "Comunidade brasileira e consulado": "Brazilian community and consulate", "Consulado-Geral do Brasil em Sydney": "Consulate-General of Brazil in Sydney", "Passaporte, procurações e registros": "Passports, powers of attorney and registrations", "Agendar serviços consulares": "Book consular services", "Embaixada do Brasil em Camberra": "Embassy of Brazil in Canberra", "Representação do Brasil na Austrália": "Brazil's diplomatic mission in Australia", "Portal Consular": "Consular Portal", "Guia do Itamaraty para quem vai": "Brazil's foreign ministry guide for travellers", "Cônsules honorários do Brasil": "Brazil's honorary consuls", "Contatos em outras capitais": "Contacts in other capital cities"};
const PROF_EN={"Oficiais e governo": "Government and official", "Cultura, museus e natureza": "Culture, museums and nature", "Para brasileiros": "For Brazilians", "Fotografia e lifestyle": "Photography and lifestyle", "Inglês australiano": "Aussie English", "Política e ativismo": "Politics and activism", "Notícias e mídia": "News and media", "Esportes": "Sport", "Tasmânia": "Tasmania", "Território do Norte": "Northern Territory", "Embaixada da Austrália no Brasil": "Australian Embassy in Brazil", "Kyle Hunter e Hayley Anderson": "Kyle Hunter and Hayley Anderson", "Netflix Austrália e NZ": "Netflix Australia and NZ", "Geelong e Bellarine": "Geelong and the Bellarine"};
const CITY_EN=[{"pop": "5.6m", "reg": "Major city", "pro": "The most jobs, the biggest Brazilian community and iconic beaches like Bondi and Manly.", "con": "The most expensive city in the country, with long commutes.", "bom": "careers, networking and big-city lovers"}, {"pop": "5.4m", "reg": "Major city", "pro": "The cultural capital: coffee, live music and events. House rents are among the cheapest of the capitals.", "con": "Changeable weather and a grey, cold winter.", "bom": "culture, study and city living"}, {"pop": "2.8m", "reg": "Major city", "pro": "Sunshine all year, 50 cent public transport fares and the build-up to the 2032 Olympics. The Gold Coast and Sunshine Coast are close by and count as designated regional areas.", "con": "Humid summers with storms, and in many suburbs you'll miss having a car.", "bom": "warm weather at a mid-range cost"}, {"pop": "2.5m", "reg": "Regional (Cat. 2)", "pro": "Mining and high wages, empty beaches, and it counts as a designated regional area for visas.", "con": "Isolated from the rest of the country, pricey flights and a different time zone from the east coast.", "bom": "mining work and the regional visa pathway"}, {"pop": "1.5m", "reg": "Regional (Cat. 2)", "pro": "One of the cheapest capitals, relaxed, with wineries nearby and regional visa benefits.", "con": "Fewer jobs and a smaller Brazilian community.", "bom": "saving money and a regional pathway"}, {"pop": "0.67m", "reg": "Regional (Cat. 2)", "pro": "Famous beaches, sunshine all year and one of the biggest Brazilian communities in the country. It counts as a designated regional area for visas.", "con": "It now has the most expensive rents in Australia, and many jobs are in tourism, hospitality and construction.", "bom": "beaches, the Brazilian community and the regional visa pathway"}, {"pop": "0.5m", "reg": "Regional (Cat. 2)", "pro": "The seat of government, high salaries, strong universities like ANU and regional visa benefits.", "con": "Cold winters, no beach and a quiet nightlife.", "bom": "uni study and a quieter life"}, {"pop": "0.37m", "reg": "Regional (Cat. 2)", "pro": "Quiet beaches, nature and a smaller-city pace, about an hour and a half from Brisbane, with regional visa benefits.", "con": "Limited public transport, high rents and a smaller job market.", "bom": "a quieter life near the beach"}, {"pop": "0.28m", "reg": "Regional (Cat. 2)", "pro": "Cheaper rent, about an hour by train to Melbourne and regional visa benefits.", "con": "Cold winters like Melbourne's and a quieter nightlife.", "bom": "saving money with Melbourne close by"}, {"pop": "0.25m", "reg": "Regional (Cat. 2)", "pro": "The lowest rent of any capital, nature everywhere and regional visa benefits.", "con": "Cold, few jobs and few direct flights.", "bom": "nature, peace and quiet, and tight budgets"}, {"pop": "0.22m", "reg": "Regional (Cat. 2)", "pro": "Beaches and mountains, the University of Wollongong (UOW), trains to Sydney and regional visa benefits.", "con": "Rents pushed up by being close to Sydney, and fewer jobs than in the capital.", "bom": "studying with Sydney close by"}, {"pop": "0.15m", "reg": "Regional (Cat. 3)", "pro": "The biggest regional visa benefits, labour shortages and heat all year round.", "con": "Very humid in the wet season, isolated and expensive for its size.", "bom": "anyone focused on the path to residency"}];
const QUIZ_EN=[["Brazilian Cultural Centre","brazilianculturalcentre"],["Budget", ["Tight", "Moderate", "Comfortable"]], ["Weather", ["Warm all year", "Four seasons", "Cold", "Don't mind"]], ["City size", ["Big city", "Mid-sized", "Laid-back"]], ["Priority", ["Jobs", "Beach and nature", "Regional visa", "Brazilian community"]]];
const REELS_EN=["Socceroos vs Brazil", "Is the Australian dream over?", "Living abroad changes you", "What's changing in Brisbane by 2032", "Everything to do when you arrive in Australia to study", "How Australia wastes migrants' talent", "The contrast of moving from São Paulo to Brisbane", "Fun facts about Australia", "The greatest Australian inventions", "A dictionary of Aussie terms and slang"];
const CITYNAME_EN={"Tasmânia": "Tasmania", "Interior": "Regional", "Brasil": "Brazil"};
const TYPES_EN={d:"Study abroad tips",t:"Work",h:"Humour",v:"Photos and vlogs",p:"Personal"};
const PAGE=document.body.dataset.page||"";
let LANG=PAGE&&document.documentElement.lang.startsWith("en")?"en":"pt";
const EN=()=>LANG==="en";
const L=(pt,en)=>EN()?en:pt;
const tA=s=>EN()&&APPS_EN[s]||s;
const tP=s=>EN()&&PROF_EN[s]||s;
const tC=s=>EN()&&CITYNAME_EN[s]||s;
const tT=k=>(EN()?TYPES_EN:TYPES)[k];
const ptCache=new Map();
function applyStatic(){
  document.documentElement.lang=EN()?"en-AU":"pt-BR";
  document.title=EN()?"Brasileiros na Austrália | Brazilians in Australia: creators, cities, agencies and arrival guide":"Brasileiros na Austrália | Criadores, cidades, agências e guia de chegada";
  document.querySelectorAll("[data-i18n]").forEach(el=>{if(!ptCache.has(el))ptCache.set(el,el.innerHTML);const k=el.dataset.i18n;el.innerHTML=EN()&&I18N[k]!=null?I18N[k]:ptCache.get(el)});
  document.querySelectorAll("[data-ph-en]").forEach(el=>{if(el.dataset.phPt==null)el.dataset.phPt=el.placeholder;el.placeholder=EN()?el.dataset.phEn:el.dataset.phPt});
  document.querySelectorAll("[data-aria-en]").forEach(el=>{if(el.dataset.ariaPt==null)el.dataset.ariaPt=el.getAttribute("aria-label");el.setAttribute("aria-label",EN()?el.dataset.ariaEn:el.dataset.ariaPt)});
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
}

/* ================= MAPAS ================= */
const BR=[[-51.6,4.2],[-50,1.8],[-49.9,0],[-48.5,-1],[-44.5,-2.5],[-41.5,-2.9],[-38.5,-3.7],[-35.5,-5.2],[-34.8,-7.1],[-35,-9],[-37,-11],[-38.5,-13],[-39,-15.5],[-39.7,-19.5],[-41,-22],[-43.2,-23],[-45,-23.8],[-46.5,-24],[-48.5,-26],[-48.6,-28.5],[-50,-30.5],[-51.5,-32],[-53.4,-33.7],[-55.5,-30.8],[-57.6,-30.2],[-56,-28],[-54.6,-25.6],[-54.3,-24],[-55.5,-22.5],[-57.9,-22],[-58,-20],[-57.5,-18],[-58.4,-16.3],[-60.2,-16.3],[-60.5,-13.8],[-62.5,-13],[-65,-11.9],[-65.4,-10],[-67.5,-10.5],[-70.5,-11],[-72.5,-10],[-73.8,-7.3],[-72.9,-5.2],[-70,-4.2],[-69.5,-1.2],[-69.8,1],[-67.2,2],[-66.9,1.2],[-64.5,1.4],[-63.4,2.2],[-64,4],[-62.8,4],[-60.8,5.2],[-60,5.2],[-59.6,1.9],[-56.5,1.9],[-54.5,2.3],[-52.9,2.2]];
const AU=[[142.5,-10.7],[143.5,-14],[145.3,-15.5],[145.8,-17],[146.3,-19],[149,-21],[150.8,-23],[153,-25.5],[153.6,-28.2],[153.1,-30.5],[152.5,-32.5],[151.2,-33.9],[150.1,-36.5],[149.9,-37.5],[147.5,-38],[146.3,-39.1],[144.9,-37.9],[143.5,-38.8],[141,-38.1],[139.7,-37.2],[139.3,-35.6],[138.5,-35.6],[138.1,-34.2],[137.7,-35.1],[136.8,-35.3],[137.5,-33.5],[137.9,-33.1],[136,-34.8],[135.2,-34.7],[134.1,-32.8],[131.2,-31.5],[128.9,-31.7],[125.9,-32.3],[123.6,-33.9],[119.9,-33.9],[117.9,-35.1],[115.6,-34.3],[115.1,-33.6],[115.7,-32.6],[115.4,-29.8],[114.6,-28.4],[113.6,-26.5],[113.8,-24],[113.7,-22],[114.6,-21.8],[116.8,-20.6],[119,-20],[121.1,-19.4],[122.2,-17.9],[123.5,-17],[125,-15.7],[126.7,-14],[128.3,-15],[129.6,-14.9],[130.2,-12.6],[131.3,-12.1],[132.6,-11.6],[132.9,-12.5],[135.8,-12],[136.9,-12.3],[135.9,-14.6],[137.6,-16],[139.3,-17.4],[140.8,-17.4],[141.6,-15],[141.6,-12.7]];
const TAS=[[144.6,-40.7],[146.6,-41.1],[148.3,-40.9],[148.3,-42.2],[147.9,-43.2],[146.8,-43.6],[145.9,-43.5],[145.2,-42.2],[144.6,-41.2]];
function drawMap(svg,polys){
  if(!svg)return;
  const all=polys.flat(),lats=all.map(p=>p[1]),lons=all.map(p=>p[0]);
  const k=Math.cos((Math.max(...lats)+Math.min(...lats))/2*Math.PI/180);
  const x0=Math.min(...lons),y0=Math.max(...lats),pad=2;
  const w=(Math.max(...lons)-x0)*k,h=y0-Math.min(...lats);
  svg.setAttribute("viewBox",`${-pad} ${-pad} ${w+pad*2} ${h+pad*2}`);
  svg.innerHTML=polys.map(pts=>`<path vector-effect="non-scaling-stroke" d="M${pts.map(([lo,la])=>((lo-x0)*k).toFixed(2)+","+(y0-la).toFixed(2)).join("L")}Z"/>`).join("");
}
drawMap($("map-br"),[BR]);drawMap($("map-au"),[AU,TAS]);
/* ================= RELÓGIOS ================= */
const zones=[["Brasília","BR","America/Sao_Paulo"],["Adelaide","SA","Australia/Adelaide"],["Brisbane","QLD","Australia/Brisbane"],["Canberra","ACT","Australia/Sydney"],["Darwin","NT","Australia/Darwin"],["Hobart","TAS","Australia/Hobart"],["Melbourne","VIC","Australia/Melbourne"],["Perth","WA","Australia/Perth"],["Sydney","NSW","Australia/Sydney"]];
function tick(){
  const d=new Date();
  const set=zones.map(([c,st,tz])=>{let t="--:--";try{t=d.toLocaleTimeString("pt-BR",{timeZone:tz,hour:"2-digit",minute:"2-digit"})}catch(e){}return`<span${st==="BR"?' class="brt"':""}>${c} (${st})<b>${t}</b></span>`+(st==="BR"?'<span class="sep" aria-hidden="true">|</span>':"")}).join("");
  const el=$("clocks");
  if(!el.firstElementChild||!el.firstElementChild.classList.contains("clk-track"))el.innerHTML='<div class="clk-track"><div class="clk-set"></div><div class="clk-set dup" aria-hidden="true"></div></div>';
  el.querySelectorAll(".clk-set").forEach(s=>s.innerHTML=set);
}
tick();setInterval(tick,30000);
const withCity=creators.filter(c=>c.city).length;

const st={city:"todas",type:"todos",q:"",who:"todos"};
function count(city){return creators.filter(c=>c.city===city).length}
/* ================= FILTROS ================= */
function renderCityChips(){if(!$("f-city"))return;
  const opts=[["todas",L("Todas","All"),creators.length],...CITIES.filter(c=>count(c[0])).map(c=>[c[0],tC(c[0]),count(c[0])]).sort((a,b)=>b[2]-a[2]||a[1].localeCompare(b[1],"pt")),["pendente",L("Indefinido","TBC"),creators.filter(c=>!c.city).length]];
  $("f-city").innerHTML=opts.map(([v,l,n])=>`<button class="chip" data-city="${esc(v)}" aria-pressed="${st.city===v}">${esc(l)}<span class="n">${n}</span></button>`).join("");
}
function renderTypeChips(){if(!$("f-type"))return;
  $("f-type").innerHTML=`<button class="chip" data-type="todos" aria-pressed="${st.type==="todos"}">${L("Todos","All")}<span class="n">${creators.length}</span></button>`+Object.entries(TYPES).map(([k])=>[k,creators.filter(c=>c.types.includes(k)).length]).sort((a,b)=>(a[0]==="p")-(b[0]==="p")||b[1]-a[1]).map(([k,n])=>`<button class="chip t-${k}" data-type="${k}" aria-pressed="${st.type===k}"><span class="sw" style="background:var(--t-${k})"></span>${tT(k)}<span class="n">${n}</span></button>`).join("");
}
function renderWhoChips(){if(!$("f-who"))return;
  const opts=[["todos",L("Todos","Everyone"),creators.length],...[["br",L("Brasileiros","Brazilians"),creators.filter(c=>!c.au).length],["au",L("Australianos","Australians"),creators.filter(c=>c.au).length]].sort((a,b)=>b[2]-a[2]),["casal",L("Casal","Couples"),creators.filter(c=>c.casal).length]];
  $("f-who").innerHTML=opts.map(([v,l,n])=>`<button class="chip${v==="au"?" w-au":""}" data-who="${v}" aria-pressed="${st.who===v}">${v==="au"?'<span class="sw" style="background:var(--yellow)"></span>':""}${l}<span class="n">${n}</span></button>`).join("");
}
on("f-who","click",e=>{const b=e.target.closest("[data-who]");if(!b)return;st.who=b.dataset.who;renderWhoChips();renderCreators()});
function setCity(c){st.city=c;renderCityChips();renderCreators()}
on("f-city","click",e=>{const b=e.target.closest("[data-city]");if(b)setCity(b.dataset.city)});
on("f-type","click",e=>{const b=e.target.closest("[data-type]");if(!b)return;st.type=b.dataset.type;renderTypeChips();renderCreators()});
on("q-creators","input",e=>{st.q=norm(e.target.value.trim());renderCreators()});
on("clear-creators","click",()=>{st.type="todos";st.q="";st.who="todos";renderWhoChips();$("q-creators").value="";renderTypeChips();setCity("todas")});

function renderCreators(){if(!$("creators"))return;
  const list=creators.filter(c=>{
    if(st.city==="pendente"&&c.city)return false;
    if(st.city!=="todas"&&st.city!=="pendente"&&c.city!==st.city)return false;
    if(st.type!=="todos"&&!c.types.includes(st.type))return false;
    if(st.who==="br"&&c.au)return false;
    if(st.who==="au"&&!c.au)return false;
    if(st.who==="casal"&&!c.casal)return false;
    if(st.q&&!norm(c.name+" "+c.handle).includes(st.q))return false;
    return true});
  const active=st.city!=="todas"||st.type!=="todos"||st.q||st.who!=="todos";
  $("clear-creators").hidden=!active;
  $("creators-count").textContent=`${String(list.length).padStart(3,"0")} ${list.length===1?L("bilhete","ticket"):L("bilhetes","tickets")} · ${withCity} ${L("com cidade confirmada","with a confirmed city")}`;
  if(!list.length){$("creators").innerHTML=`<div class="empty">${L("Ninguém com essa combinação ainda. Escolha outra cidade ou tire um filtro.","No one matches that combination yet. Pick another city or remove a filter.")}</div>`;return}
  $("creators").innerHTML=list.map(c=>{
    const code=c.city?cityCode[c.city]||c.city.slice(0,3).toUpperCase():"?";
    return`<a class="pass" href="${ig(c.handle)}" target="_blank" rel="noopener" aria-label="${esc(c.name)}, @${esc(c.handle)} ${L("no Instagram","on Instagram")}">
      <div class="pass-main">
        <h3>${esc(c.name)}</h3>
        <span class="handle">@${esc(c.handle)}</span>
        <div class="tags">${c.au?`<span class="tag au">🇦🇺 ${L("Australiano","Australian")}</span>`:""}${c.types.map(k=>`<span class="tag ${k}">${tT(k)}</span>`).join("")}</div>
      </div>
      <div class="stub${c.city?"":" unk"}"><span class="label">${L("Destino","Destination")}</span><b>${code}</b><span class="label">${c.city?esc(tC(c.city)):L("Indefinido","TBC")}</span></div>
    </a>`}).join("");
}

/* ================= AGÊNCIAS ================= */
const badge=b=>b===2?`<span class="agb b2">✈︎✈︎ ${L("Escritório na AU","Office in AU")}</span>`:b===1?`<span class="agb b1">✈︎ ${L("Foco na AU","AU focus")}</span>`:"";
let agF="todas";
function renderAgChips(){if(!$("f-ag"))return;
  const o=[["todas",L("Todas","All"),agencies.length],["1",L("Foco na Austrália","Australia focus"),agencies.filter(a=>a.b===1).length],["2",L("Escritório na Austrália","Office in Australia"),agencies.filter(a=>a.b===2).length]];
  $("f-ag").innerHTML=o.map(([v,l,n])=>`<button class="chip" data-ag="${v}" aria-pressed="${agF===v}">${v==="todas"?"":`<span aria-hidden="true">${v==="2"?"✈︎✈︎":"✈︎"}</span>`}${l}<span class="n">${n}</span></button>`).join("");
}
on("f-ag","click",e=>{const b=e.target.closest("[data-ag]");if(!b)return;agF=b.dataset.ag;renderAgChips();renderAgencies($("q-agencies").value.trim())});
function renderAgencies(q=""){if(!$("agencies"))return;
  const nq=norm(q);
  const list=[...agencies].sort((a,b)=>a.name.localeCompare(b.name,"pt")).map((a,i)=>({...a,rank:i+1})).filter(a=>(agF==="todas"||a.b===+agF)&&(!nq||norm(a.name+" "+a.handle).includes(nq)));
  $("agencies").innerHTML=list.length?list.map(a=>`<tr><td class="r">BR${String(a.rank).padStart(3,"0")}</td><td>${esc(a.name)}${a.b?`<span class="agm">${badge(a.b)}</span>`:""}</td><td><a href="${ig(a.handle)}" target="_blank" rel="noopener">@${esc(a.handle)}</a></td><td class="st">${badge(a.b)}</td></tr>`).join(""):`<tr><td colspan="4" style="color:var(--board-dim)">${L("NENHUMA AGÊNCIA COM ESSE FILTRO","NO AGENCY MATCHES THAT FILTER")}</td></tr>`;
  $("agencies-count").textContent=`${list.length} ${list.length===1?L("agência","agency"):L("agências","agencies")}`;
}
on("q-agencies","input",e=>renderAgencies(e.target.value.trim()));

/* ================= APPS ================= */
function renderApps(q=""){if(!$("apps-grid"))return;
  const nq=norm(q);
  const html=APPS.map(([cat,items])=>{
    const f=items.filter(i=>!nq||norm(cat+" "+tA(cat)+" "+i[0]+" "+i[1]+" "+tA(i[1])).includes(nq)).sort((a,b)=>tA(a[0]).localeCompare(tA(b[0]),EN()?"en":"pt",{sensitivity:"base"}));
    if(!f.length)return"";
    return`<div class="acat"><header><h2>${esc(tA(cat))}</h2><span class="label">${String(f.length).padStart(2,"0")}</span></header><ul>${f.map(([n,d,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(tA(n))}</a><span>${esc(tA(d))}</span></li>`).join("")}</ul></div>`}).join("");
  $("apps-grid").innerHTML=html||`<div class="empty" style="border:0">${L('Nada encontrado. Tente "banco", "aluguel" ou "emprego".','Nothing found. Try "bank", "rent" or "jobs".')}</div>`;
}
on("q-apps","input",e=>renderApps(e.target.value.trim()));

/* ================= CIDADES ================= */
/* custo, calor, porte, emprego, praia, regional, comunidade: notas 1 a 5 (custo 5 = mais barato; regional 0 = sem benefício) */
const CITYDATA=[
 {n:"Sydney",c:"SYD",st:"NSW",pop:"5,6 mi",rent:780,sum:"26°",win:"17°",reg:"Grande cidade",s:{custo:1,calor:3,porte:5,emprego:5,praia:5,regional:0,br:5,frio:1},
  pro:"Mais vagas de emprego, a maior comunidade brasileira e praias icônicas como Bondi e Manly.",con:"A cidade mais cara do país e deslocamentos longos.",bom:"carreira, networking e quem quer metrópole"},
 {n:"Melbourne",c:"MEL",st:"VIC",pop:"5,4 mi",rent:600,sum:"26°",win:"14°",reg:"Grande cidade",s:{custo:3,calor:1,porte:5,emprego:5,praia:3,regional:0,br:3,frio:3},
  pro:"Capital cultural, café, música e eventos. Aluguel de casa entre os mais baratos das capitais.",con:"Clima instável, inverno cinza e frio.",bom:"cultura, estudo e vida urbana"},
 {n:"Brisbane",c:"BNE",st:"QLD",pop:"2,8 mi",rent:660,sum:"30°",win:"22°",reg:"Grande cidade",s:{custo:3,calor:5,porte:4,emprego:4,praia:4,regional:1,br:4,frio:0},
  pro:"Sol o ano todo, transporte público a 50 centavos por viagem e obras das Olimpíadas de 2032. Gold Coast e Sunshine Coast ficam perto e contam como região designada.",con:"Verão úmido com tempestades; em muitos bairros o carro faz falta.",bom:"clima quente com custo médio"},
 {n:"Perth",c:"PER",st:"WA",pop:"2,5 mi",rent:700,sum:"31°",win:"19°",reg:"Regional (cat. 2)",s:{custo:2,calor:4,porte:3,emprego:4,praia:5,regional:4,br:3,frio:1},
  pro:"Mineração e salários altos, praias vazias e conta como região designada para vistos.",con:"Isolada do resto do país, voos caros e fuso diferente da costa leste.",bom:"trabalho em mineração e visto regional"},
 {n:"Adelaide",c:"ADL",st:"SA",pop:"1,5 mi",rent:550,sum:"29°",win:"15°",reg:"Regional (cat. 2)",s:{custo:4,calor:2,porte:3,emprego:3,praia:3,regional:4,br:2,frio:2},
  pro:"Uma das capitais mais baratas, tranquila, com vinícolas por perto e benefício regional para vistos.",con:"Menos vagas e comunidade brasileira menor.",bom:"economizar e buscar caminho regional"},
 {n:"Gold Coast",c:"OOL",st:"QLD",pop:"0,67 mi",rent:850,sum:"29°",win:"22°",reg:"Regional (cat. 2)",s:{custo:1,calor:5,porte:3,emprego:3,praia:5,regional:4,br:5,frio:0},
  pro:"Praias famosas, sol o ano todo e uma das maiores comunidades brasileiras do país. Conta como região designada para vistos.",con:"Hoje tem o aluguel mais caro da Austrália, e boa parte das vagas está em turismo, hospitalidade e construção.",bom:"praia, comunidade brasileira e visto regional"},
 {n:"Canberra",c:"CBR",st:"ACT",pop:"0,5 mi",rent:580,sum:"28°",win:"12°",reg:"Regional (cat. 2)",s:{custo:3,calor:1,porte:2,emprego:3,praia:1,regional:4,br:1,frio:4},
  pro:"Capital do governo, salários altos, universidades fortes como a ANU e benefício regional.",con:"Inverno frio, sem praia e vida noturna discreta.",bom:"estudo universitário e quem prefere calma"},
 {n:"Sunshine Coast",c:"MCY",st:"QLD",pop:"0,37 mi",rent:718,sum:"29°",win:"21°",reg:"Regional (cat. 2)",s:{custo:2,calor:5,porte:2,emprego:2,praia:5,regional:4,br:3,frio:0},
  pro:"Praias tranquilas, natureza e ritmo de cidade menor, a cerca de uma hora e meia de Brisbane, com benefício regional para vistos.",con:"Transporte público limitado, aluguel alto e mercado de trabalho menor.",bom:"quem busca sossego perto da praia"},
 {n:"Geelong",c:"AVV",st:"VIC",pop:"0,28 mi",rent:519,sum:"26°",win:"14°",reg:"Regional (cat. 2)",s:{custo:4,calor:1,porte:2,emprego:3,praia:3,regional:4,br:2,frio:3},
  pro:"Aluguel mais em conta, cerca de uma hora de trem até Melbourne e benefício regional para vistos.",con:"Inverno frio como o de Melbourne e vida noturna mais calma.",bom:"economizar com Melbourne por perto"},
 {n:"Hobart",c:"HBA",st:"TAS",pop:"0,25 mi",rent:520,sum:"22°",win:"12°",reg:"Regional (cat. 2)",s:{custo:5,calor:1,porte:1,emprego:2,praia:4,regional:4,br:1,frio:5},
  pro:"O menor aluguel entre as capitais, natureza por todo lado e benefício regional.",con:"Frio, poucas vagas e poucos voos diretos.",bom:"natureza, sossego e orçamento curto"},
 {n:"Wollongong",c:"WOL",st:"NSW",pop:"0,22 mi",rent:692,sum:"26°",win:"18°",reg:"Regional (cat. 2)",s:{custo:3,calor:2,porte:2,emprego:3,praia:5,regional:4,br:2,frio:1},
  pro:"Praias e montanhas, a Universidade de Wollongong (UOW), trem para Sydney e benefício regional para vistos.",con:"Aluguel puxado pela proximidade de Sydney e menos vagas que na capital.",bom:"estudar com Sydney por perto"},
 {n:"Darwin",c:"DRW",st:"NT",pop:"0,15 mi",rent:650,sum:"32°",win:"30°",reg:"Regional (cat. 3)",s:{custo:2,calor:5,porte:1,emprego:3,praia:3,regional:5,br:1,frio:0},
  pro:"Os maiores benefícios regionais para visto, falta de mão de obra e calor o ano todo.",con:"Muito úmida na estação das chuvas, isolada e com custo alto para o porte.",bom:"quem prioriza o caminho para a residência"}
];
const QUIZ=[
 ["Orçamento",[["Apertado",{custo:3}],["Médio",{custo:1}],["Folgado",{}]]],
 ["Clima",[["Calor o ano todo",{calor:5}],["Quatro estações",{calor:-5}],["Frio",{frio:6}],["Tanto faz",{}]]],
 ["Tipo de cidade",[["Metrópole",{porte:3}],["Média",{porte:1,custo:1}],["Tranquila",{porte:-3}]]],
 ["Prioridade",[["Emprego",{emprego:3}],["Praia e natureza",{praia:3}],["Visto regional",{regional:3}],["Comunidade brasileira",{br:3}]]]
];
const qs=QUIZ.map(()=>null);
const dots=n=>"●".repeat(n)+`<i>${"●".repeat(5-n)}</i>`;
const WISE={"Sydney": [60, 82, 72], "Melbourne": [57, 86, 62], "Brisbane": [51, 87, 68], "Perth": [56, 86, 64], "Adelaide": [58, 87, 73], "Gold Coast": [56, 87, 59], "Canberra": [59, 87, 78], "Hobart": [55, 87, 72], "Darwin": [55, 86, 42]};
const wDots=(n,k)=>{const w=WISE[n];if(!w)return`<span class="nd">${L("sem dados","no data")}</span>`;const vs=Object.values(WISE).map(x=>x[k]),mn=Math.min(...vs),mx=Math.max(...vs);return dots(1+Math.round(4*(w[k]-mn)/(mx-mn)))+` <span class="wv">${w[k]}</span>`};
function renderQuiz(){if(!$("quiz"))return;
  $("quiz").innerHTML=QUIZ.map(([q,opts],i)=>`<div class="q"><span class="label">${L(q,QUIZ_EN[i][0])}</span><div class="chips">${opts.map(([l],j)=>`<button class="chip" data-q="${i}" data-o="${j}" aria-pressed="${qs[i]===j}">${L(l,QUIZ_EN[i][1][j])}</button>`).join("")}</div></div>`).join("");
}
function scores(){
  return CITYDATA.map(c=>{let t=0;QUIZ.forEach(([,opts],i)=>{if(qs[i]==null)return;const w=opts[qs[i]][1];for(const k in w)t+=w[k]*(c.s[k]-2.5)});return{c,t}}).sort((a,b)=>b.t-a.t);
}
function renderCities(){if(!$("cities"))return;
  const answered=qs.some(x=>x!=null);
  const sc=scores(),top=answered?sc.slice(0,3).map(x=>x.c.n):[];
  $("cityrank").innerHTML=answered?`<span class="label">${L("Combinam mais com você","Your best matches")}</span>`+sc.slice(0,3).map((x,i)=>`<span class="rk"><b>${L((i+1)+"º",["1st","2nd","3rd"][i])}</b>${x.c.n}</span>`).join("")+`<button class="linkbtn" id="quiz-reset">${L("Limpar respostas","Clear answers")}</button>`:`<span class="label">${L("Escolha as respostas acima para ver o resultado","Pick your answers above to see the results")}</span>`;
  const order=answered?sc.map(x=>x.c):CITYDATA;
  $("cities").innerHTML=order.map(c=>{const e=CITY_EN[CITYDATA.indexOf(c)];const g=k=>EN()?e[k]:c[k];return`<article class="city${top.includes(c.n)?" top":""}">
    <header><h2>${c.n}</h2><span class="code">${c.c} · ${c.st}</span></header>
    <dl>
      <div><dt>${L("Apartamento/semana","Unit per week")}</dt><dd>${L("A$ ","A$")}${c.rent}</dd></div>
      <div><dt>${L("População","Population")}</dt><dd>${g("pop")}</dd></div>
      <div><dt>${L("Máx. jan · jul","Max Jan · Jul")}</dt><dd>${c.sum} · ${c.win}</dd></div>
      <div><dt>${L("Visto","Visa")}</dt><dd>${g("reg")}</dd></div>
      <div><dt>${L("Emprego","Jobs")}</dt><dd class="dots">${dots(c.s.emprego)}</dd></div>
      <div><dt>${L("Comunidade BR","Brazilian community")}</dt><dd class="dots">${dots(c.s.br)}</dd></div>
      <div><dt>${L("Custo de vida","Cost of living")}</dt><dd class="dots">${wDots(c.n,0)}</dd></div>
      <div><dt>${L("Padrão de vida","Quality of life")}</dt><dd class="dots">${wDots(c.n,1)}</dd></div>
      <div><dt>${L("Segurança","Safety")}</dt><dd class="dots">${wDots(c.n,2)}</dd></div>
    </dl>
    <div class="pc"><p><b>${L("A favor","Pros")}</b>${g("pro")}</p><p><b>${L("Contra","Cons")}</b>${g("con")}</p></div>
    <footer>${L("Bom para","Good for")} ${g("bom")}</footer>
  </article>`}).join("");
  const r=$("quiz-reset");if(r)r.addEventListener("click",()=>{qs.fill(null);renderQuiz();renderCities()});
}
on("quiz","click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const i=+b.dataset.q,j=+b.dataset.o;qs[i]=qs[i]===j?null:j;renderQuiz();renderCities()});
const maxRent=Math.max(...CITYDATA.map(c=>c.rent));
function renderRent(){if(!$("rentbars"))return;$("rentbars").innerHTML=[...CITYDATA].sort((a,b)=>b.rent-a.rent).map(c=>`<div class="rbar${c.rent===maxRent?" max":""}"><span>${c.n}</span><i style="width:${(c.rent/maxRent*100).toFixed(1)}%"></i><b>${L("A$ ","A$")}${c.rent}</b></div>`).join("")}
renderRent();
renderQuiz();renderCities();

/* ================= PERFIS SOBRE A AUSTRÁLIA ================= */
const PROFILES=[["Oficiais e governo", [["Australia", "australia"], ["Australian Government", "ausgov"], ["Embaixada da Austrália no Brasil", "australianobrasil"], ["Embassy of Brazil in Australia", "brazilinaus"], ["Study Australia", "studyauofficial"], ["Study Australia Brazil", "studyauofficial_brazil"], ["Services Australia", "services.australia"], ["Fair Work", "fairworkgovau"], ["Department of Health", "healthgovau"], ["Australian Bureau of Statistics", "absstats"], ["Australia Day", "australiaday"], ["Australian of the Year", "australianoftheyear"], ["Australian Public Service", "auspublicservice"], ["Indigenous", "indigenous_gov"], ["Insider Guides", "insiderguidesau"], ["Wikimedia Australia", "wikimediaau"], ["BRACCA Australia", "bracca_australia"]]], ["Cultura, museus e natureza", [["Australian Geographic", "australiangeographic"], ["Australian Museum", "australianmuseum"], ["National Museum of Australia", "nationalmuseumofaustralia"], ["National Gallery of Australia", "nationalgalleryaus"], ["Australian War Memorial", "awmemorial"], ["National Archives of Australia", "naagovau"], ["National Film & Sound Archive", "nfsaonline"], ["Australian Science Innovations", "auscienceinnovations"], ["Australia Zoo", "australiazoo"], ["Taronga Zoo", "tarongazoo"], ["Gourmet Traveller", "gourmettraveller"], ["Time Out Australia", "timeoutaustralia"]]], ["Para brasileiros", [["SBS Portuguese", "sbs_portuguese"], ["Brazil Week", "brazilweekau"], ["ABRISA Melbourne", "abrisabrazilianassociation"], ["Brazilian Film Festival", "brazilianfilmfestival.au"], ["Brazilian Association SA", "brazilianassociationsa"], ["Brazilian Community WA", "braziliancommunitywa"], ["Papo Calcinha Austrália", "papocalcinhaaus"]]], ["Fotografia e lifestyle", [["Andreas Kindblom", "viewfinderandy"], ["Ashleigh Bridget", "ashleighbridget"], ["Brinkley Davies", "brinkleydavies"], ["Elise Cook", "elisecook"], ["Emma Hyde", "emmaphotoaus"], ["Fiona Sheppard", "photogra_fi"], ["Jarrad Seng", "jarradseng"], ["Jesse Lindemann", "photobohemian"], ["Johnny Gaskell", "johnny_gaskell"], ["Keiran Lusk", "keiranlusk"], ["Kyle Hunter e Hayley Anderson", "haylsa"], ["Lauren Bath", "laurenepbath"], ["Mark Fitz", "_markfitz"], ["Pauly Vella", "paulyvella"], ["Phil Warring", "phlipvids"], ["Reuben Nutt", "reubennutt"], ["Sean Scott", "seanscottphotography"], ["Shane-Lee Botha", "graingaze"], ["Sid Hewison", "sids.ventures"], ["Tom Forrest", "outbacktom"], ["Tracy Olive", "tracyolive"], ["TikTok Australia", "tiktok_australia"]]], ["Inglês australiano", [["Amanda Boyce", "aussie.english.with.amanda"], ["Aussie Slang Gang", "aussie.slang.gang"], ["Candice Moll", "australianaccenttips"], ["Canguro English", "canguroenglish"], ["Emily", "esldownunder"], ["Emma Jakobi", "mmmenglish_emma"], ["Glen Speering", "australiansteachenglish"], ["Jessica Emmerson", "fluent.futuros"], ["Hugo Groom", "hugo.groom"], ["Jem", "aussiewithjem"], ["Lauren", "laurenglish.official"], ["Matthew McGuire", "realmattmcguire"], ["Max", "englishwithmax"], ["Monty Franklin", "montyfranklin"], ["Pete Smissen", "aussieenglish_"], ["Your Aussie Teacher", "youraussieteacherg"]]], ["Política e ativismo", [["Anthony Albanese", "albomp"], ["Georgie Purcell", "georgie.purcell.ajp"], ["Grace Tame", "tamepunk"], ["Konrad Benjamin", "punterspolitics"], ["Joey Carbstrong", "joey_carbstrong"], ["Lidia Thorpe", "senatorthorpe"], ["Peter Singer", "peter__singer"], ["David Pocock", "davidpocock"]]], ["Notícias e mídia", [["ABC News", "abcnews_au"], ["ABC Indigenous", "abcindigenous"], ["ABC iview", "abciview"], ["SBS Australia", "sbs_australia"], ["SBS News", "sbsnews_au"], ["Guardian Australia", "guardianaustralia"], ["The Sydney Morning Herald", "sydneymorningherald"], ["The Australian", "the.australian"], ["The Daily Aus", "thedailyaus"], ["The New Daily", "thenewdaily"], ["news.com.au", "newscomauhq"], ["nine.com.au", "ninecomau"], ["Mumbrella", "mumbrella_aus"], ["7NEWS Australia", "7newsaustralia"], ["9News", "9news"], ["10 News First", "10newsfirst"], ["Netflix Austrália e NZ", "netflixanz"]]], ["Esportes", [["AFL", "afl"], ["AFL Women's", "aflwomens"], ["NRL", "nrl"], ["Wallabies", "wallabies"], ["cricket.com.au", "cricketcomau"], ["Australian Open", "australianopen"], ["Football Australia", "footballaus"], ["Socceroos", "socceroos"], ["Matildas", "matildas"], ["Australian Olympic Team", "ausolympicteam"], ["Paralympics Australia", "ausparalympics"], ["Commonwealth Games Australia", "commgamesaus"], ["Athletics Australia", "athleticsaustralia"], ["Australian Sports Commission", "asc"], ["ABC Sport", "abc_sport"], ["Fox Sports Australia", "foxsportsaus"], ["The Sporting News Australia", "sportingnewsau"], ["SPORTbible Australia", "sportbibleaustralia"], ["ESL Australia", "eslaustralia"], ["Twitch ANZ", "twitch_anz"]]], ["New South Wales", [["Visit NSW", "visitnsw"], ["Sydney", "sydney"], ["City of Sydney", "cityofsydney"], ["Sydney Opera House", "sydneyoperahouse"], ["ABC Sydney", "abcinsydney"], ["7NEWS Sydney", "7newssyd"], ["9News Sydney", "9newssydney"], ["City of Newcastle", "citynewcastle.au"], ["Wollongong", "visitwollongong"], ["City of Wollongong", "wollongongcity"], ["Central Coast Council", "centralcoastcouncil"], ["Love Central Coast", "lovecentralcoastnsw"], ["Lake Macquarie", "ourlakemac"], ["Port Macquarie", "portmacquarie"], ["Wagga Wagga", "visitwaggawagga"], ["Jervis Bay Tourism", "jervisbaytourism"]]], ["Victoria", [["Visit Melbourne", "visitmelbourne"], ["City of Melbourne", "cityofmelbourne"], ["What's On Melbourne", "whatsonmelb"], ["ABC Melbourne", "abcinmelbourne"], ["7NEWS Melbourne", "7newsmelbourne"], ["9News Melbourne", "9newsmelbourne"], ["10 News First Melbourne", "10newsfirstmelb"], ["Geelong e Bellarine", "visitgeelongbellarine"], ["Visit Ballarat", "visitballarat"], ["City of Ballarat", "cityofballarat"], ["Explore Bendigo", "explorebendigo"]]], ["Queensland", [["Queensland", "queensland"], ["Queensland Government", "qldgov"], ["Visit Brisbane", "visitbrisbane"], ["Brisbane City", "brisbanecity"], ["Brisbane City Council", "brisbanecitycouncil"], ["ABC Brisbane", "abcbrisbane"], ["Experience Gold Coast", "experiencegoldcoast"], ["City of Gold Coast", "cityofgoldcoast"], ["Visit Sunshine Coast", "visitsunshinecoast"], ["Sunshine Coast", "sunshinecoast"], ["Visit Noosa", "visitnoosa"], ["Cairns Tourism", "cairnstourism"], ["Tropical North Queensland", "tropicalnorthqueensland"], ["Townsville", "townsvillenorthqueensland"], ["Toowoomba Region", "toowoombaregion"], ["The Whitsundays", "whitsundaysqld"], ["Visit Mackay Isaac", "visitmackayisaac"], ["Bundaberg Region", "visitbundaberg"], ["Gladstone Region", "gladstoneregion"], ["Outback Queensland", "outbackqueensland"], ["Queensland Country", "qld_country"], ["Great Barrier Reef Marine Park", "gbrmarinepark"], ["7NEWS Queensland", "7newsqueensland"], ["9News Queensland", "9newsqueensland"], ["10 Queensland", "10queensland"], ["7NEWS Gold Coast", "7newsgc"], ["9News Gold Coast", "9newsgoldcoast"], ["7NEWS North Queensland", "7newsnq"]]], ["Western Australia", [["Western Australia", "westernaustralia"], ["WA Government", "wagovernment"], ["Amazing WA", "amazing_wa"], ["City of Perth", "cityofperth"], ["Perth is OK!", "perthisok"], ["ABC Perth", "abcperth"], ["7NEWS Perth", "7newsperth"], ["9News Perth", "9newsperth"], ["10 Perth", "10perth"], ["Golden Outback", "australiasgoldenoutback"], ["Visit Mandurah", "visitmandurah"], ["City of Rockingham", "cityofrockingham"], ["Bunbury", "cityofbunbury"], ["Kalgoorlie-Boulder", "cityofkalgoorlieboulder"]]], ["South Australia", [["South Australia", "southaustralia"], ["City of Adelaide", "cityofadelaide"], ["ABC Adelaide", "abcadelaide"], ["7NEWS Adelaide", "7newsadelaide"], ["9News Adelaide", "9newsadelaide"], ["10 Adelaide", "10adelaide"], ["Visit Mount Gambier", "visitmountgambier"], ["Town of Gawler", "townofgawler"]]], ["Tasmânia", [["Tasmania", "tasmania"], ["Brand Tasmania", "brandtasmania"], ["City of Hobart", "cityofhobarttas"], ["ABC Hobart", "abchobart"], ["East Coast Tasmania", "eastcoasttasmania"], ["Visit Northern Tasmania", "visitnortherntasmania"], ["Launceston Central", "launcestoncentral"]]], ["Território do Norte", [["Northern Territory", "ntaustralia"], ["City of Darwin", "city_of_darwin"], ["ABC Darwin", "abcdarwin"], ["9News Darwin", "9newsdarwin"], ["Explore Uluru", "exploreuluru"], ["Visit Central Australia", "visitcentralaus"], ["Alice Springs", "alicespringstowncouncil"], ["Let's do Darwin", "letsdodarwin"]]], ["Canberra (ACT)", [["Visit Canberra", "visitcanberra"], ["WeAreCBR", "wearecbr"], ["National Capital Authority", "nca_gov_au"], ["ABC Canberra", "abccanberra"]]]];
const pst={cat:"todas",q:""};
function renderProfiles(){if(!$("pf-cats"))return;
  const nq=norm(pst.q);
  $("pf-cats").innerHTML=[["todas",L("Todas","All"),PROFILES.reduce((a,c)=>a+c[1].length,0)],...PROFILES.map(([c,l])=>[c,tP(c),l.length])].map(([v,l,n])=>`<button class="chip" data-pcat="${esc(v)}" aria-pressed="${pst.cat===v}">${esc(l)}<span class="n">${n}</span></button>`).join("");
  const html=PROFILES.filter(([c])=>pst.cat==="todas"||pst.cat===c).map(([c,l])=>{const f=l.filter(([n,h])=>!nq||norm(n+" "+tP(n)+" "+h+" "+c+" "+tP(c)).includes(nq)).sort((a,b)=>tP(a[0]).localeCompare(tP(b[0]),EN()?"en":"pt",{sensitivity:"base"}));if(!f.length)return"";return`<div class="pcat"><h2>${esc(tP(c))}<span class="label">${String(f.length).padStart(2,"0")}</span></h2><div class="plist">${f.map(([n,h])=>`<a class="pchip" href="${ig(h)}" target="_blank" rel="noopener"><b>${esc(tP(n))}</b><span>@${esc(h)}</span></a>`).join("")}</div></div>`}).join("");
  $("pf-list").innerHTML=html||`<div class="empty">${L("Nenhum perfil com esse nome.","No accounts by that name.")}</div>`;
}
on("pf-cats","click",e=>{const b=e.target.closest("[data-pcat]");if(!b)return;pst.cat=b.dataset.pcat;renderProfiles()});
on("q-profiles","input",e=>{pst.q=e.target.value.trim();renderProfiles()});
renderProfiles();

/* ================= DICIONÁRIO ================= */
const DICT=[["Ambo", "Ambulance", "Ambulância"], ["Ankle-biter", "Small child", "Criança pequena"], ["Arro", "Arrogant", "Arrogante"], ["Arvo", "Afternoon", "Tarde"], ["Aussie", "Australian", "Australiano(a)"], ["Aussie salute", "Waving a hand to swat away flies", "Abanar a mão para espantar moscas, gesto típico no interior"], ["Avo", "Avocado", "Abacate"], ["Awks", "Awkward", "Estranho, constrangedor"], ["Barbie / Barby", "Barbecue", "Churrasco"], ["Bathers", "Swimsuit", "Roupa de banho"], ["Berko", "Someone who gets angry for no apparent reason", "Alguém que fica bravo sem motivo aparente"], ["Bevvies", "Drinks", "Bebidas, drinks"], ["Bikkie", "Biscuit", "Biscoito, bolacha"], ["Bizzo", "Business", "Negócio"], ["Bloke", "Man", "Cara, homem, rapaz"], ["Bloody oath", "Of course, complete agreement", "Com certeza! (concordância total)"], ["Blotto", "Very drunk", "Muito bêbado"], ["Bludger", "Someone who is lazy", "Alguém preguiçoso, folgado"], ["Bogan", "An uncouth or unsophisticated person", "Pessoa rude ou sem sofisticação, caipira; estilo de vida simples, sem ligar para a aparência, geralmente associado ao interior ou aos subúrbios"], ["Bogan chic", "A mix of bogan style with fancy, fashionable things", "Mistura de elementos \"bogan\" com coisas chiques"], ["Bottle-o", "Bottle shop, liquor store", "Loja de bebidas alcoólicas"], ["Brekkie / Brekky", "Breakfast", "Café da manhã"], ["Brolly", "Umbrella", "Guarda-chuva"], ["Cabbie", "Taxi driver", "Motorista de táxi"], ["Cactus", "An unpleasant, obnoxious person; also something broken", "Pessoa desagradável; também algo quebrado, que não funciona"], ["Chewie", "Chewing gum", "Chiclete"], ["Chockers", "Completely full", "Lotado, totalmente cheio"], ["Chokkie", "Chocolate", "Chocolate"], ["Chook", "Chicken", "Galinha, frango"], ["Chrissie", "Christmas", "Natal"], ["Chuck", "Throw", "Jogar, arremessar"], ["Chuck on", "Put on", "Colocar, vestir"], ["Chunder", "Throw up", "Vomitar"], ["Clanger", "An inappropriate comment", "Comentário inoportuno, gafe"], ["Coldie", "A nice, cold beer", "Cerveja bem gelada"], ["Cossies", "Swimmers, swimming costume", "Roupa de banho"], ["Crack on", "Let's get started, keep going", "Vamos começar, vamos continuar"], ["Crook", "Sick", "Doente"], ["Cunt", "Fool (very offensive, though mates may use it affectionately)", "Canalha, idiota (muito ofensivo, mas entre amigos pode ser usado de forma carinhosa)"], ["Cuppa", "A cup of tea or coffee", "Xícara de chá ou café"], ["D'ya", "Do you", "\"Você...?\" no começo de uma pergunta"], ["Daggy", "Uncool, unfashionable", "Brega, fora de moda"], ["Dead horse", "Tomato sauce", "Molho de tomate, ketchup"], ["Defo", "Definitely", "Com certeza, definitivamente"], ["Devo", "Devastated, upset", "Arrasado, chateado"], ["Docos", "Documentaries", "Documentários"], ["Dog's eye", "Meat pie", "Torta de carne"], ["Drongo", "Idiot", "Idiota"], ["Dunny", "Toilet", "Banheiro, privada"], ["Durry / Duzza", "Cigarette", "Cigarro"], ["Eshays", "Young troublemakers, often from the outer suburbs", "Grupo de jovens de estilo \"quebrada\", que podem ser encrenqueiros"], ["Esky", "A portable cooler", "Caixa térmica portátil"], ["Fair dinkum", "Genuine, real", "Genuíno, verdadeiro"], ["Feed", "Meal", "Refeição, comida"], ["Footy / Footie", "Football (AFL or rugby league)", "Futebol australiano (AFL) ou rugby, dependendo do estado"], ["G'day", "Hello, good day", "Olá, bom dia"], ["Galah", "A foolish person", "Pessoa boba, idiota"], ["Goldie", "$1 or $2 coin", "Moeda de 1 ou 2 dólares"], ["Good on ya", "Good job, well done", "Bom trabalho, muito bem"], ["Gorge", "Gorgeous", "Lindo(a)"], ["Grog", "Alcohol", "Bebida alcoólica"], ["Grouse", "Great, excellent", "Ótimo, excelente"], ["Hard yakka", "Hard work", "Trabalho duro, pesado"], ["Have a crack", "Give it a try", "Tentar, dar uma chance"], ["Heaps", "A lot", "Muito, bastante"], ["Hoon", "A reckless driver", "Motorista irresponsável"], ["Hooroo", "Goodbye", "Tchau"], ["Hospo", "Hospitality (cafés, bars and restaurants)", "Hospitalidade: trabalho em cafés, bares e restaurantes"], ["Idiot box", "Television", "Televisão"], ["Jocks", "Underwear", "Cueca"], ["Joey", "Baby kangaroo", "Filhote de canguru"], ["Juice", "Petrol", "Gasolina"], ["Kanga", "Kangaroo", "Canguru"], ["Knackered", "Tired", "Cansado, exausto"], ["Layabout", "A lazy person", "Pessoa preguiçosa"], ["Lippie", "Lipstick", "Batom"], ["Littlies", "Small children", "Crianças pequenas"], ["Lobster", "$20 note", "Nota de 20 dólares australianos"], ["Lolly", "Sweet, candy", "Doce, bala"], ["Macca's", "McDonald's", "McDonald's"], ["Mate", "Friend", "Amigo, companheiro"], ["Minny", "Minute", "Minuto"], ["Moolah", "Money", "Dinheiro"], ["Mozzie", "Mosquito", "Mosquito, pernilongo"], ["Mundy", "Monday", "Segunda-feira"], ["Mushies", "Mushrooms", "Cogumelos"], ["Nana", "Banana", "Banana"], ["Narky", "Grumpy, moody", "Chateado, mal-humorado"], ["No drama", "No problem", "Sem problemas"], ["No wozzas", "No worries", "Sem problemas, relaxa"], ["Noah", "Shark (from \"Noah's ark\")", "Tubarão"], ["Nuke", "To microwave something", "Esquentar no micro-ondas"], ["On the piss", "Out drinking a lot", "Sair para beber muito"], ["Oz", "Australia", "Austrália"], ["Ozzie", "Aussie", "Australiano(a)"], ["Pineapple", "$50 note", "Nota de 50 dólares australianos"], ["Pissed", "Very drunk", "Muito bêbado"], ["Polly", "Politician", "Político"], ["Pommie / Pom", "Person from the UK", "Pessoa do Reino Unido"], ["Port", "Suitcase or school bag", "Mala ou mochila escolar"], ["Prawn", "Someone who's had a bit too much to drink", "Pessoa que bebeu um pouco demais"], ["Preggers", "Pregnant", "Grávida"], ["Pressie", "Present, gift", "Presente"], ["Ranga", "Redhead", "Ruivo(a)"], ["Reckon", "To think, to believe (\"I reckon...\")", "Achar, pensar (\"I reckon\" = eu acho)"], ["Rego", "Car registration", "Registro do carro"], ["Righto", "OK, all right", "Beleza, tá bom"], ["Ripper", "Awesome", "Incrível, sensacional"], ["Roomie", "Roommate", "Colega de quarto"], ["Rubbish", "Garbage, trash", "Lixo"], ["Sambo / Sammie / Sanga / Sanger", "Sandwich", "Sanduíche"], ["Schoolies", "Celebration week for school leavers", "Tradição de uma a três semanas de festa para quem acabou de terminar o ensino médio"], ["Servo", "Service station, petrol station", "Posto de gasolina"], ["Smoko", "A short break from work", "Pausa no trabalho"], ["Snag", "Sausage", "Linguiça, salsicha (clássica no churrasco)"], ["Stick", "Surfboard", "Prancha de surfe"], ["Stickybeak", "A nosy person", "Pessoa curiosa, fofoqueira"], ["Stirrer", "Someone who deliberately causes trouble", "Alguém que causa confusão de propósito"], ["Straya", "Australia", "Austrália"], ["Stubby", "A small bottle of beer", "Garrafinha de cerveja"], ["Sundy", "Sunday", "Domingo"], ["Sunnies", "Sunglasses", "Óculos escuros"], ["Ta", "Thank you", "Obrigado(a)"], ["Thongs", "Flip-flops", "Chinelos"], ["Ticker", "Heart", "Coração"], ["Tinny", "Can of beer; also a small aluminium boat", "Lata de cerveja; também um barquinho de alumínio"], ["Toddler", "A small child aged 1 to 3", "Criança de 1 a 3 anos (também usado nos EUA e no Reino Unido)"], ["Togs", "Swimwear", "Roupa de banho"], ["Tot", "A baby, toddler", "Bebê"], ["Truckie", "Truck driver", "Caminhoneiro"], ["Tucker", "Food", "Comida, refeição"], ["Ute", "Utility vehicle, pick-up", "Caminhonete"], ["Wadyasay", "What did you say?", "O que você disse?"], ["Wee", "Pee", "Xixi"], ["Woofa", "Dog", "Cachorro"], ["Ya", "You", "Você"], ["Yonks", "A long time", "Há muito tempo"], ["Zonked", "Exhausted", "Extremamente cansado"]];
const dst={q:"",l:""};
function renderDict(){if(!$("dict"))return;
  const nq=norm(dst.q);
  const letters=[...new Set(DICT.map(d=>d[0][0].toUpperCase()))].sort();
  $("dic-letters").innerHTML=[["",L("Todas","All")],...letters.map(x=>[x,x])].map(([v,l])=>`<button class="chip" data-l="${v}" aria-pressed="${dst.l===v}">${l}</button>`).join("");
  const list=DICT.filter(([t,en,pt])=>(!dst.l||t[0].toUpperCase()===dst.l)&&(!nq||norm(t+" "+en+" "+pt).includes(nq)));
  $("dic-count").textContent=`${list.length} ${list.length===1?L("termo","term"):L("termos","terms")}`;
  $("dict").innerHTML=list.length?list.map(([t,en,pt])=>`<div class="term"><b lang="en-AU">${esc(t)}</b><span class="m">${esc(L(pt,en))}</span><span class="o">${EN()?"PT: "+esc(pt):"EN: "+esc(en)}</span></div>`).join(""):`<div class="empty">${L("Nenhum termo encontrado.","No terms found.")}</div>`;
}
on("dic-letters","click",e=>{const b=e.target.closest("[data-l]");if(!b)return;dst.l=dst.l===b.dataset.l?"":b.dataset.l;renderDict()});
on("q-dic","input",e=>{dst.q=e.target.value.trim();renderDict()});
renderDict();

/* ================= FATOS ================= */
const FACTS={"stats": [["28 mi", "28m", "habitantes (jun/2026)", "people (Jun 2026)"], ["7,69 mi km²", "7.69m km²", "6º maior país do mundo", "6th largest country"], ["6 + 2", "6 + 2", "estados e territórios", "states and territories"], ["Canberra", "Canberra", "capital federal", "national capital"], ["A$", "A$", "dólar australiano (AUD)", "Australian dollar (AUD)"], ["300+", "300+", "línguas faladas", "languages spoken"], ["32%", "32%", "nasceram em outro país", "born overseas"], ["600+", "600+", "parques nacionais", "national parks"]], "facts": [["Nome e símbolos", "Name and symbols", "O nome oficial é Commonwealth of Australia (Comunidade da Austrália). As cores nacionais, verde e dourado, foram proclamadas em 1984 e hoje são definidas como Pantone 348C e 116C.", "The official name is the Commonwealth of Australia. The national colours, green and gold, were proclaimed in 1984 and are defined today as Pantone 348C and 116C."], ["Idioma", "Language", "O inglês é a língua principal (a Austrália não tem um idioma oficial definido em lei), mas o país fala mais de 300 línguas. No Censo de 2021, 28% das pessoas falavam outra língua em casa, e as mais comuns eram mandarim, árabe, vietnamita, cantonês e punjabi.", "English is the main language (Australia has no official language in law), but more than 300 languages are spoken. At the 2021 Census, 28% of people spoke another language at home, and the most common were Mandarin, Arabic, Vietnamese, Cantonese and Punjabi."], ["Localização e tamanho", "Location and size", "Fica no hemisfério sul, entre os oceanos Índico e Pacífico, na Oceania. Com 7,69 milhões de km², é o 6º maior país do mundo e o único que ocupa um continente inteiro: a maior ilha e o menor continente.", "It sits in the southern hemisphere between the Indian and Pacific oceans, in Oceania. At 7.69 million km² it's the world's 6th largest country and the only one that covers a whole continent: the biggest island and the smallest continent."], ["Estados e capitais", "States and capitals", "Seis estados: New South Wales (Sydney), Victoria (Melbourne), Queensland (Brisbane), Western Australia (Perth), South Australia (Adelaide) e Tasmania (Hobart). Dois territórios: Australian Capital Territory (Canberra, a capital do país) e Northern Territory (Darwin).", "Six states: New South Wales (Sydney), Victoria (Melbourne), Queensland (Brisbane), Western Australia (Perth), South Australia (Adelaide) and Tasmania (Hobart). Two territories: the Australian Capital Territory (Canberra, the national capital) and the Northern Territory (Darwin)."], ["População", "Population", "São cerca de 28 milhões de pessoas (ABS, junho de 2026), mais de cinco vezes a Nova Zelândia. Só Sydney, Melbourne, Brisbane, Perth e Adelaide passam de 1 milhão de habitantes, e todas ficam no litoral.", "About 28 million people (ABS, June 2026), more than five times New Zealand. Only Sydney, Melbourne, Brisbane, Perth and Adelaide have over a million people, and all of them are on the coast."], ["Diversidade", "Diversity", "Moram aqui pessoas de quase 200 nacionalidades: 32% da população nasceu em outro país (ABS, junho de 2025). No Censo de 2021, 36,7% tinham pai e mãe nascidos fora, e 812.728 pessoas (3,2%) se identificaram como aborígenes ou das Ilhas do Estreito de Torres.", "People from nearly 200 nationalities live here: 32% of the population was born overseas (ABS, June 2025). At the 2021 Census, 36.7% had both parents born overseas, and 812,728 people (3.2%) identified as Aboriginal and/or Torres Strait Islander."], ["Brasileiros na Austrália", "Brazilians in Australia", "Brasil e Austrália têm relações diplomáticas desde 1945. Segundo o ABS, cerca de 74 mil moradores da Austrália nasceram no Brasil (junho de 2025), e o Censo de 2021 registrou quase 40 mil pessoas de ascendência brasileira. O Censo de 2026 foi em 11 de agosto, e os primeiros resultados saem por volta de junho de 2027.", "Brazil and Australia have had diplomatic relations since 1945. According to the ABS, about 74,000 Australian residents were born in Brazil (June 2025), and the 2021 Census counted almost 40,000 people of Brazilian ancestry. The 2026 Census was held on 11 August, with first results due around June 2027."], ["Governo", "Government", "É uma democracia parlamentar federal, inspirada no modelo britânico, liderada pelo primeiro-ministro. Também é uma monarquia constitucional: o rei do Reino Unido é o chefe de Estado, com papel simbólico, e muitos australianos defendem virar república.", "It's a federal parliamentary democracy based on the British model and led by the Prime Minister. It's also a constitutional monarchy: the King of the United Kingdom is head of state in a symbolic role, and many Australians would like to become a republic."], ["História", "History", "Os aborígenes chegaram há cerca de 60 mil anos e formam uma das culturas vivas mais antigas do planeta. Os holandeses desembarcaram em 1606 e os britânicos fundaram a colônia penal em 1788. A corrida do ouro começou em 1851 e, em 1901, as seis colônias se uniram na Federação.", "Aboriginal people arrived around 60,000 years ago and form one of the oldest continuous living cultures on Earth. Dutch explorers landed in 1606 and the British founded a penal colony in 1788. The gold rush began in 1851 and in 1901 the six colonies joined together in Federation."], ["Reconciliação", "Reconciliation", "Desde os anos 1960 o país busca reparar injustiças contra os povos indígenas. Em 2008, o governo pediu desculpas formalmente às Gerações Roubadas, e o National Sorry Day, em 26 de maio, relembra esses erros.", "Since the 1960s the country has worked to address injustices against Indigenous peoples. In 2008 the government formally apologised to the Stolen Generations, and National Sorry Day, on 26 May, remembers those wrongs."], ["Economia", "Economy", "Economia aberta e diversificada, com 28 anos seguidos de crescimento antes da pandemia. Exporta minério de ferro, ouro, carvão e gás, além de lã, trigo, carne e vinho. A educação internacional é a maior exportação de serviços, e a China é a principal parceira comercial.", "An open, diversified economy that grew for 28 years in a row before the pandemic. It exports iron ore, gold, coal and gas, as well as wool, wheat, beef and wine. International education is the biggest services export, and China is the main trading partner."], ["Educação", "Education", "São 13 anos de escola, do Prep ao Year 12, obrigatória até pelo menos 16 anos. O país tem 43 universidades, e 9 delas estão entre as 100 melhores do mundo no QS 2027 (a UNSW lidera no país, em 19º). É um dos destinos mais procurados por estudantes internacionais.", "School runs for 13 years, from Prep to Year 12, and is compulsory until at least 16. There are 43 universities, and 9 of them are in the world's top 100 in the QS 2027 rankings (UNSW leads the country at 19th). It's one of the most popular destinations for international students."], ["Saúde e qualidade de vida", "Health and quality of life", "O sistema público, o Medicare, está entre os mais eficientes do mundo. A expectativa de vida é de 85 anos para mulheres e 81 para homens, e o país aparece sempre no topo de rankings como o IDH e o Índice Global da Paz.", "The public system, Medicare, is among the most efficient in the world. Life expectancy is 85 for women and 81 for men, and the country regularly ranks near the top of indexes like the HDI and the Global Peace Index."], ["Natureza e clima", "Nature and climate", "O clima vai do tropical no norte ao temperado no sul, com o outback árido no centro e neve nas montanhas do sudeste. Só 6% da terra é cultivável. O Uluru tem 348 m de altura, e a Great Artesian Basin é a maior reserva de água subterrânea do mundo.", "The climate ranges from tropical in the north to temperate in the south, with the arid outback in the middle and snow in the south-east's mountains. Only 6% of the land is arable. Uluru stands 348 m tall, and the Great Artesian Basin is the world's largest underground water reserve."], ["Biodiversidade", "Biodiversity", "Cerca de 10% da biodiversidade do planeta vive aqui, muita dela só aqui: mais de 140 espécies de marsupiais, como canguru, coala, wombat e diabo-da-tasmânia, além do ornitorrinco. As áreas marinhas protegidas cobrem 37% das águas, incluindo a Grande Barreira de Corais, o maior recife do mundo. O país tem mais de 600 parques nacionais.", "Around 10% of the world's biodiversity lives here, much of it found nowhere else: more than 140 marsupial species such as kangaroos, koalas, wombats and Tasmanian devils, plus the platypus. Marine protected areas cover 37% of its waters, including the Great Barrier Reef, the world's largest reef. The country has more than 600 national parks."], ["Estilo de vida e esporte", "Lifestyle and sport", "O jeito australiano é descontraído e acolhedor, com muita vida ao ar livre, praia e churrasco. Surfe, críquete, rugby e futebol australiano (AFL) são paixões nacionais; futebol, basquete, netball, tênis e Fórmula 1 também têm muito público.", "The Aussie way of life is laid-back and welcoming, with plenty of outdoor living, beaches and barbies. Surfing, cricket, rugby and Aussie rules (AFL) are national passions, and soccer, basketball, netball, tennis and Formula 1 are hugely popular too."], ["Jogos Olímpicos", "Olympic Games", "A Austrália já sediou duas Olimpíadas de Verão, Melbourne 1956 e Sydney 2000, que também recebeu as Paralimpíadas. Brisbane será a sede dos Jogos de 2032.", "Australia has hosted two Summer Olympics, Melbourne 1956 and Sydney 2000, which also hosted the Paralympics. Brisbane will host the 2032 Games."], ["Fórmula 1", "Formula 1", "O Grande Prêmio da Austrália foi disputado nas ruas de Adelaide de 1985 a 1995. Desde 1996 acontece no circuito de Albert Park, em Melbourne, e muitas vezes abre a temporada.", "The Australian Grand Prix was held on the streets of Adelaide from 1985 to 1995. Since 1996 it has been held at Albert Park in Melbourne, often as the season opener."], ["Copas do Mundo", "World Cups", "O país coorganizou com a Nova Zelândia a Copa do Mundo de Futebol Feminino de 2023, recordista de público. Também sediou a Copa do Mundo de Rugby de 2003, as Copas de Críquete de 1992 e 2015 (com a Nova Zelândia) e a Copa T20 de Críquete de 2022. Vêm aí as Copas de Rugby masculina, em 2027, e feminina, em 2029.", "Australia co-hosted the record-breaking 2023 FIFA Women's World Cup with New Zealand. It also hosted the 2003 Rugby World Cup, the 1992 and 2015 Cricket World Cups (with New Zealand) and the 2022 T20 World Cup. Next up are the men's Rugby World Cup in 2027 and the women's in 2029."]], "cities": [[1, "Grande Sydney", "Greater Sydney", 5450496, "NSW"], [2, "Grande Melbourne", "Greater Melbourne", 5207145, "VIC"], [3, "Grande Brisbane", "Greater Brisbane", 2706966, "QLD"], [4, "Grande Perth", "Greater Perth", 2309338, "WA"], [5, "Grande Adelaide", "Greater Adelaide", 1446380, "SA"], [6, "Gold Coast", "Gold Coast", 666087, "QLD"], [7, "Canberra", "Canberra", 466566, "ACT"], [8, "Sunshine Coast", "Sunshine Coast", 365942, "QLD"], [9, "Central Coast", "Central Coast", 351934, "NSW"], [10, "Grande Geelong", "Greater Geelong", 282809, "VIC"], [11, "Grande Hobart", "Greater Hobart", 253654, "TAS"], [12, "Wollongong", "Wollongong", 219141, "NSW"], [13, "Townsville", "Townsville", 201433, "QLD"], [14, "Toowoomba", "Toowoomba", 181821, "QLD"], [15, "Cairns", "Cairns", 175398, "QLD"], [16, "Newcastle", "Newcastle", 174294, "NSW"], [17, "Grande Darwin", "Greater Darwin", 150736, "NT"], [18, "Mackay", "Mackay", 126907, "QLD"], [19, "Grande Bendigo", "Greater Bendigo", 124174, "VIC"], [20, "Ballarat", "Ballarat", 118137, "VIC"], [21, "Bundaberg", "Bundaberg", 104166, "QLD"], [22, "Port Macquarie-Hastings", "Port Macquarie-Hastings", 89596, "NSW"], [23, "Rockhampton", "Rockhampton", 84517, "QLD"], [24, "Coffs Harbour", "Coffs Harbour", 80489, "NSW"], [25, "Launceston", "Launceston", 71788, "TAS"]]};
const fst={s:""};
function renderFacts(){if(!$("fact-stats"))return;
  $("fact-stats").innerHTML=FACTS.stats.map(([vp,ve,lp,le])=>`<div class="stat"><b>${L(vp,ve)}</b><span>${L(lp,le)}</span></div>`).join("");
  const G=[["O país","The country","Nome, idioma, tamanho e divisão política","Name, language, size and states",[0,1,2,3]],
    ["As pessoas","The people","Quem vive aqui, e quantos brasileiros","Who lives here, and how many Brazilians",[4,5,6]],
    ["História e governo","History and government","Das primeiras nações à democracia de hoje","From the First Nations to today's democracy",[8,9,7]],
    ["Vida e economia","Life and economy","Trabalho, estudo e saúde","Work, study and health",[10,11,12]],
    ["Esporte e grandes eventos","Sport and big events","Olimpíadas, Fórmula 1 e Copas do Mundo","Olympics, Formula 1 and World Cups",[15,16,17,18]],
    ["Natureza","Nature","Clima, paisagens e bichos que só existem aqui","Climate, landscapes and wildlife found nowhere else",[13,14]]];
  const IC=["🏷️","🗣️","🧭","🗺️","👥","🌏","🇧🇷","🏛️","📜","🤝","💼","🎓","🩺","🌦️","🦘","🏄","🏅","🏎️","🏆"];
  $("fact-cards").innerHTML=G.map(([gp,ge,sp,se,ix])=>`<div class="fgroup"><header><h2>${L(gp,ge)}</h2><p>${L(sp,se)}</p></header><div class="fgrid">${ix.map(i=>{const [tp,te,dp,de]=FACTS.facts[i];return`<article class="fcard"><span class="ic" aria-hidden="true">${IC[i]}</span><h3>${L(tp,te)}</h3><p>${L(dp,de)}</p></article>`}).join("")}</div></div>`).join("");
  const list=FACTS.cities,max=FACTS.cities[0][3];
  const fmt=n=>n.toLocaleString(EN()?"en-AU":"pt-BR");
  $("pop-bars").innerHTML=list.map(([rk,np,ne,pop,st])=>`<div class="rbar${rk===1?" max":""}"><span class="rk0">${rk}</span><span>${esc(L(np,ne))} <span class="st">${st}</span></span><i style="width:${(pop/max*100).toFixed(1)}%"></i><b>${fmt(pop)}</b></div>`).join("");
}
renderFacts();

/* ================= REELS ================= */
/* Para publicar um reel em produção, cole o link no lugar de "" */
const REELS=[
 ["Socceroos vs Brazil","https://www.instagram.com/sencientista/reel/Dd9DRY-hVZw/"],
 ["O sonho australiano acabou?","https://www.instagram.com/gdayjulio/reel/DePWP-aCcGW/"],
 ["Morar fora muda a gente","https://www.instagram.com/p/DeT9oU4iRog/"],
 ["O que vai mudar em Brisbane até 2032",""],
 ["Tudo que você tem que fazer quando chega de intercâmbio na Austrália",""],
 ["Como a Austrália desperdiça o talento de imigrantes",""],
 ["O contraste da mudança de São Paulo para Brisbane",""],
 ["Curiosidades sobre a Austrália",""],
 ["As maiores invenções australianas",""],
 ["Dicionário de termos e gírias australianas",""]
];
function renderReels(){if(!$("reels-grid"))return;$("reels-grid").innerHTML=REELS.map(([t0,u],i)=>{const t=L(t0,REELS_EN[i]);
  const n=`<span class="label">Reel ${String(i+1).padStart(2,"0")}</span>`;
  return u?`<a class="reel" href="${u}" target="_blank" rel="noopener" aria-label="${L("Assistir","Watch")} ${esc(t)} ${L("no Instagram","on Instagram")}">${n}<h2>${esc(t)}</h2><div class="foot"><span>${L("Assistir no Instagram","Watch on Instagram")}</span><span class="play"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8z" fill="currentColor"/></svg></span></div></a>`
   :`<div class="reel">${n}<h2>${esc(t)}</h2><div class="foot"><span>${L("Em produção","In production")}</span></div><span class="soon">${L("Em breve","Coming soon")}</span></div>`;
}).join("")}
renderReels();

/* ================= GUIA ================= */
on("toggle-all","click",function(){const ds=[...document.querySelectorAll("#guide details")];const open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);this.textContent=open?L("Fechar todas as etapas","Close all steps"):L("Abrir todas as etapas","Open all steps")});

/* na impressão, todas as etapas e perguntas saem abertas; depois, volta como estava */
let closed=[];
window.addEventListener("beforeprint",()=>{closed=[...document.querySelectorAll("main details:not([open])")];closed.forEach(d=>d.open=true)});
window.addEventListener("afterprint",()=>{closed.forEach(d=>d.open=false);closed=[]});

/* ================= COPIAR ================= */


/* ================= APPS E PERFIS ================= */
function sub(id){document.querySelectorAll("#apps .seg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.sub===id));document.querySelectorAll("#apps .sub").forEach(d=>d.hidden=d.id!==id)}
const segEl=document.querySelector("#apps .seg");if(segEl)segEl.addEventListener("click",e=>{const b=e.target.closest("[data-sub]");if(b)sub(b.dataset.sub)});
/* ================= ABAS (só no arquivo-fonte) ================= */
const tabs=[...document.querySelectorAll(".tab")];
function show(id,scroll){
  if(id==="perfis"){id="apps";sub("lista-perfis")}
  if(!$(id)||!$(id).matches("main section"))id="criadores";
  tabs.forEach(t=>t.setAttribute("aria-selected",t.dataset.tab===id));
  document.querySelectorAll("main section").forEach(s=>s.hidden=s.id!==id);
  try{localStorage.setItem("bna-tab",id)}catch(e){}
  if(scroll)window.scrollTo({top:document.querySelector("main").offsetTop-document.querySelector(".site").offsetHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
const site=document.querySelector(".site"),burger=$("burger"),hint=$("hint");
function menu(open){site.classList.toggle("open",open);burger.setAttribute("aria-expanded",open);burger.setAttribute("aria-label",open?L("Fechar menu","Close menu"):L("Abrir menu","Open menu"))}
function hideHint(){if(hint.hidden)return;hint.hidden=true;burger.classList.remove("pulse");try{localStorage.setItem("bna-hint","1")}catch(e){}}
burger.addEventListener("click",()=>{hideHint();menu(!site.classList.contains("open"))});
on("hint-x","click",hideHint);
hint.addEventListener("click",e=>{if(e.target.id!=="hint-x"){hideHint();menu(true)}});
let seen=false;try{seen=localStorage.getItem("bna-hint")==="1"}catch(e){}
if(!seen&&matchMedia("(max-width:1179px)").matches){setTimeout(()=>{hint.hidden=false;burger.classList.add("pulse")},900);setTimeout(hideHint,12000)}
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
if(!PAGE){
  tabs.forEach(t=>t.addEventListener("click",()=>{menu(false);show(t.dataset.tab,true)}));
  on("brand","click",()=>{show("criadores",false);window.scrollTo({top:0,behavior:"smooth"})});
  window.addEventListener("hashchange",()=>show(location.hash.slice(1),true));
}else if(PAGE==="apps"){
  const ph=()=>{if(location.hash==="#perfis")sub("lista-perfis")};ph();window.addEventListener("hashchange",ph);
}

function renderAll(){if(!PAGE)applyStatic();renderCityChips();renderTypeChips();renderWhoChips();renderCreators();renderAgChips();renderAgencies(val("q-agencies"));renderApps(val("q-apps"));renderQuiz();renderCities();renderRent();renderProfiles();renderReels();renderDict();renderFacts();if($("toggle-all"))$("toggle-all").textContent=L("Abrir todas as etapas","Open all steps");if($("n-apps")){$("n-apps").textContent=nApps;$("n-perfis").textContent=PROFILES.reduce((s,c)=>s+c[1].length,0)}}
if(!PAGE)document.querySelector(".lang").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(!b||b.dataset.lang===LANG)return;LANG=b.dataset.lang;renderAll()});
if(!PAGE&&new URLSearchParams(location.search).get("lang")==="en")LANG="en";
renderAll();
if(!PAGE){
  let start=(location.hash||"").slice(1);
  if(!start){try{start=localStorage.getItem("bna-tab")||""}catch(e){}}
  show(start||"criadores",false);
}
})();