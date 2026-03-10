import TabSelect from "../ui/TabSelect"
import Projects from "../sections/Projects"
import AboutMe from "../sections/AboutMe"
import Socials from "../sections/Socials"
import Skills from "../sections/Skills"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"


function Main() {

    const [selectedTab, setSelectedTab] = useState('Projetos');

    const handleTabChange = (tab) => {
        setSelectedTab(tab);
    };

    let content;
    switch(selectedTab) {
        case 'Projetos':
            content = <Projects />;
            break;
        case 'Sobre mim':
            content = <AboutMe />;
            break;
        case 'Sociais':
            content = <Socials />;
            break;
        case 'Habilidades':
            content = <Skills />;
            break;
        default:
            content = <Projects />;
    }

    return(
        <main>

            <div className="main_banner">
                <img className="main_banner__img" src="./teste02.jpg" />
                <img className="main_banner__avatar" src="./download.jpg" />
            </div>

            <div className="main_infos">

                <p className="main_infos__name">Nome Usuario</p>

                <p className="main_infos__city">Cidade</p>

                <ul className="main_infos__more">
                    <li className="main_infos__more__item">
                        <p>45</p>
                        <p>Projects</p>
                    </li>
                    <li className="main_infos__more__item">
                        <p>45</p>
                        <p>Projects</p>
                    </li>
                    <li className="main_infos__more__item">
                        <p>45</p>
                        <p>Projects</p>
                    </li>
                </ul>

            </div>

            <div className="main_cards">

                <TabSelect selectedTab={selectedTab} onTabChange={handleTabChange} />

                <div className="main_cards__dinamic_content">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedTab}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        >
                            {content}
                        </motion.div>
                    </AnimatePresence>

                </div>

                <button className="main_cards__see_more">Veja Mais</button>

            </div>

        </main>
    )

}

export default Main