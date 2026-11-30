const { createApp, ref, computed, watch } = Vue;

const app = createApp({
    setup() {
        const fullName = 'Zsolt Takacs';
        const savedLanguage = localStorage.getItem('portfolio-language');
        const language = ref(savedLanguage === 'hu' ? 'hu' : 'en');
        const translations = {
            en: {
                navAbout: 'About', navProjects: 'Projects', navContact: 'Contact',
                aboutTitle: 'About Me', projectsTitle: 'Projects', contactTitle: 'Contact me',
                showCode: '[show code]', showProject: '[show project]',
                bio: [
                    "A full-stack developer who loves being one of the makers of today's tech-driven world.",
                    "I like providing solutions to everyday problems, make others' work easier. Interested in exploring the potential in big data and connected things.",
                    'I love nature, particularly hiking, foraging and eating mushrooms and herbs, canning, cooking, learning languages for fun.'
                ]
            },
            hu: {
                navAbout: 'Rólam', navProjects: 'Projektek', navContact: 'Kapcsolat',
                aboutTitle: 'Rólam', projectsTitle: 'Projektek', contactTitle: 'Kapcsolat',
                showCode: '[forráskód]', showProject: '[projekt]',
                bio: [
                    'Full-stack fejlesztő vagyok, aki örömét leli abban, hogy részt vehet a mai technológiavezérelt világ alakításában.',
                    'Szeretek a mindennapi problémákra megoldásokat találni, és könnyebbé tenni mások munkáját. Érdekel a big data és az összekapcsolt eszközökben rejlő lehetőségek feltárása.',
                    'Szeretem a természetet, különösen a túrázást, a gombák és gyógynövények gyűjtését, az ételbefőzést, a főzést és a nyelvek játékos tanulását.'
                ]
            }
        };
        const copy = computed(() => translations[language.value]);

        const setLanguage = (nextLanguage) => {
            language.value = nextLanguage;
            localStorage.setItem('portfolio-language', nextLanguage);
        };

        watch(language, (nextLanguage) => {
            document.documentElement.lang = nextLanguage;
        }, { immediate: true });
        const nickname = 'ignotus87';
        const mainTags = ['.net', 'wpf', 'full-stack', 'sql-server', 'php', 'javascript', 'etc.'];
        const projects = ref([
            {
                title: 'Mushroom quiz',
                titleHu: 'Gombakvíz',
                link: 'https://ignotus87.github.io/mushroom-quiz/',
                codeLink: 'https://github.com/ignotus87/mushroom-quiz',
                tags: ['js', 'html', 'map'],
                description: 'A quiz of the mushroom species of Hungary',
                descriptionHu: 'Magyarországi gombafajokról szóló kvíz',
                thumbnail: 'images/mige.png'
            },
            {
                title: 'Fairy gardens on map',
                titleHu: 'Tündérkertek térképen',
                link: 'https://ignotus87.github.io/tunderkertek/',
                codeLink: 'https://github.com/ignotus87/tunderkertek',
                tags: ['js', 'html', 'map'],
                description: 'Show all fairy gardens (native fruit tree gardens) of the Carpatian basin on a map',
                descriptionHu: 'A Kárpát-medence tündérkertjeinek megjelenítése térképen',
                thumbnail: 'images/tunderkert.jpg'
            },
            {
                title: 'Mushroom inspector registry',
                titleHu: 'Gombavizsgáló nyilvántartás',
                link: 'https://github.com/ignotus87/mushroom-inspector-registry',
                codeLink: 'https://github.com/ignotus87/mushroom-inspector-registry',
                tags: ['Alteryx'],
                description: 'Make a structured data set of a not-so-well formatted data source, the registry of the Hungarian mushroom inspectors, provided by the government as a pdf file',
                descriptionHu: 'Strukturált adatkészlet készítése a kormány által PDF-ben közzétett, kevésbé strukturált magyar gombavizsgáló-nyilvántartásból',
                thumbnail: 'images/mige.png'
            },
            {
                title: 'Quiz about the Gerje',
                titleHu: 'Kvíz a Gerjéről',
                link: 'https://ignotus87.github.io/gerje-kviz/',
                codeLink: 'https://github.com/ignotus87/gerje-kviz',
                tags: ['js', 'html'],
                description: 'a Hungarian quiz on the stream Gerje flowing through Albertirsa',
                descriptionHu: 'Magyar nyelvű kvíz az Albertirsán átfolyó Gerje-patakról',
                thumbnail: 'images/gerje-kviz.png'
            },
            {
                title: 'mushroom lookup',
                titleHu: 'Gombakereső',
                link: 'https://ignotus87.github.io/mige-lookup/',
                codeLink: 'https://github.com/ignotus87/mige-lookup',
                tags: ['js', 'html'],
                description: 'lookup app for searching in the indexed repository of MIGE - Miskolci Gombász Egyesület',
                descriptionHu: 'Keresőalkalmazás a Miskolci Gombász Egyesület indexelt adatbázisában',
                thumbnail: 'images/mige.png'
            },
            {
                title: 'albertirsa.info',
                titleHu: 'albertirsa.info',
                link: 'https://ignotus87.github.io/albertirsa/',
                codeLink: 'https://github.com/ignotus87/albertirsa',
                tags: ['js', 'html'],
                description: 'info repo page for the city of Albertirsa',
                descriptionHu: 'Albertirsa város információs oldala',
                thumbnail: 'images/albertirsa.png'
            },
            {
                title: 'hungarian fish quiz',
                titleHu: 'Magyar halfajok kvíze',
                link: 'https://ignotus87.github.io/hu-fish-quiz/',
                codeLink: 'https://github.com/ignotus87/hu-fish-quiz',
                tags: ['js', 'html'],
                description: 'learning material for the Hungarian fisher certificate',
                descriptionHu: 'Tananyag a magyarországi horgászvizsgához',
                thumbnail: 'images/fish.jpg'
            },
            {
                title: 'barcode generator in wpf',
                titleHu: 'Vonalkódgenerátor WPF-ben',
                link: 'https://github.com/ignotus87/barcodegenerator',
                codeLink: 'https://github.com/ignotus87/barcodegenerator',
                tags: ['.net', 'wpf', 'c#'],
                description: 'a barcode generator implemented in wpf, utilizing zxing',
                descriptionHu: 'WPF-alapú vonalkódgenerátor ZXing könyvtárral',
                thumbnail: 'images/barcode.png'
            },
            {
                title: 'laugh!',
                titleHu: 'Nevess!',
                link: 'https://github.com/ignotus87/laughapp',
                codeLink: 'https://github.com/ignotus87/laughapp',
                tags: ['xamarin forms', 'xamarin android'],
                description: 'a sample app showing a random image with playing a random sound, switching to another one when tapped. also includes an ad bar.',
                descriptionHu: 'Mintaalkalmazás véletlenszerű képpel és hanggal, érintésre vált a következőre. Reklámsávot is tartalmaz.',
                thumbnail: 'images/laugh-thumbnail.png'
            },
            {
                title: 'rfid reader',
                titleHu: 'RFID-olvasó',
                link: 'https://github.com/ignotus87/rfidreader',
                codeLink: 'https://github.com/ignotus87/rfidreader',
                tags: ['xamarin android'],
                description: 'a xamarin app to collect mifare smart card ids or in fact any other rfid.',
                descriptionHu: 'Xamarin alkalmazás MIFARE és egyéb RFID-kártyák azonosítóinak gyűjtésére',
                thumbnail: 'images/smartcard.jpg'
            },
            {
                title: 'wpf please wait - example application',
                titleHu: 'WPF „Please wait” példaprogram',
                link: 'https://github.com/ignotus87/wpfpleasewaitexample',
                codeLink: 'https://github.com/ignotus87/wpfpleasewaitexample',
                tags: ['.net', 'wpf', 'c#'],
                description: 'a sample app demonstrating the use of the busyindicator of xceed wpf toolkit in an application.',
                descriptionHu: 'Mintaprogram az Xceed WPF Toolkit BusyIndicator komponensének használatához',
                thumbnail: 'images/please-wait.jpg'
            },
            {
                title: 'wpf printable user control template demo',
                titleHu: 'Nyomtatható WPF-felhasználóvezérlő sablon',
                link: 'https://github.com/ignotus87/wpfprintusercontrol',
                codeLink: 'https://github.com/ignotus87/wpfprintusercontrol',
                tags: ['.net', 'wpf', 'c#'],
                description: 'a sample app showing you how to create a printable, a4-sized template of 2x6 labels containing some pieces of text.',
                descriptionHu: 'Mintaprogram A4-es, 2×6 címkét tartalmazó nyomtatható WPF-sablon készítéséhez',
                thumbnail: 'images/printable.jpg'
            }
        ]);

        const projectTitle = (project) => language.value === 'hu' ? (project.titleHu || project.title) : project.title;
        const projectDescription = (project) => language.value === 'hu' ? (project.descriptionHu || project.description) : project.description;

        return {
            projects,
            fullName,
            nickname,
            mainTags,
            language,
            copy,
            setLanguage,
            projectTitle,
            projectDescription
        }
    }
});
app.mount("#main-container");
