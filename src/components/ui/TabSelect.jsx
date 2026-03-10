

import { motion } from "framer-motion"

function TabSelect({ selectedTab, onTabChange }) {


    return(
        <div className="tabselect">

            <motion.p
                className={`tabselect__options ${selectedTab === 'Projetos' ? 'selected' : ''}`}
                onClick={() => onTabChange('Projetos')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Projetos
            </motion.p>

            <motion.p
                className={`tabselect__options ${selectedTab === 'Sobre mim' ? 'selected' : ''}`}
                onClick={() => onTabChange('Sobre mim')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Sobre mim
            </motion.p>

            <motion.p
                className={`tabselect__options ${selectedTab === 'Sociais' ? 'selected' : ''}`}
                onClick={() => onTabChange('Sociais')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Sociais
            </motion.p>

            <motion.p
                className={`tabselect__options ${selectedTab === 'Habilidades' ? 'selected' : ''}`}
                onClick={() => onTabChange('Habilidades')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Habilidades
            </motion.p>  

        </div>
    )
}

export default TabSelect