import ada from "../assets/images/ada-1.webp"
import babbage from "../assets/images/babbage.webp"
import engine from "../assets/images/babbage-engine.jpg"
import hollerith from "../assets/images/hollerith-small.jpg"
import tabulator from "../assets/images/tabulator.webp"
import turing from "../assets/images/turing-smaller.jpg"
import vannevar from "../assets/images/v-bush.jpg"
import notes from "../assets/images/ada-noteg.jpg"
import flowers from "../assets/images/tommy-flowers-titled.png"
import tube from "../assets/images/vacuum-tube.png"


export const timeline = [
    {
        year: "1830s",
        location: "United Kingdom 🇬🇧",
        events: [
            "Charles Babbage shows off his 'Difference Engine', which he claimed could solve polynomial equations",
            "The 'Difference Engine' used vertical shafts, with disks that could be turned to any numeral",
            "Ada Lovelace becomes intrigued by the machine on one of Babbage's weekly evening gatherings",
            "In 1834, Babbage thinks of a general-purpose computer, which he names the 'Analytical Engine'"
        ],

        images: [
            {
                src: babbage,
                alt: "Charles Babbage"
            },

            {
                src: engine,
                alt: "Ada Lovelace"
            }
        ]
    },

    {
        year: "1840s",
        location: "United Kingdom 🇬🇧",
        events: [
            "In 1843, Ada Lovelace publishes her 'Notes' on Babbage's Analytical Engine, in which she explored the concepts of a reprogrammable general-purpose machine",
            "She also noted that such a machine could store, manipulate, process and act upon anything expressable in symbols",
            "She noted that it could alter relationship between any symbols that were logically related e.g. musical notations"
        ],
        images:[
            {
                src: ada,
                alt: "Ada Lovelace"
            },
            {
                src:notes,
                alt: "Ada Lovelace's Notes"
            }
        ]
    },

    {
        year: "1890",
        location: "United States of America 🇺🇸",
        events: [
            "Herman Hollerith develops an electromagnetical tabulating machine for punched cards to automate 1890's census",
            "It was the first major use of electrical circuits to process information",
            "Hollerith's company, Tabulating Machine Company, is founded in 1896, which later became IBM"
        ],
        images:[
            {
                src: hollerith,
                alt: "Herman Hollerith"
            },

            {
                src: tabulator,
                alt: "Hollerith's Tabulating Machine"
            }

        ]
    },

    {
        year: "1931",
        location: "U.S & U.K",
        events: [
            "Vannevar Bush, an MIT engineering Professor, builds the Differential Analyzer, world's first analog electrical-mechanical computer",
            "The Differential Analyzer (size of a small bedroom) could solve equations containing 18 variables",
            "Alan Turing, studying at King's College Cambridge, reads Von Neumann's 'Mathematical Foundations of Quantum Mechanics'"
        ],
        images:[
            {
                src: turing,
                alt: "Alan Turing"
            },

            {
                src: vannevar,
                alt: "Vannevar Bush"
            }

        ]
    },


    {
        year: "1935",
        location: "United Kingdom 🇬🇧",
        events: [
            "British engineer Tommy Flowers pioneers the use of vaccuum tubes as on-off switches in electronical circuits (faster than then-common circuits made from mechanical switches and relays",
            "Tommy Flowers later designs and build Collosus (WWII)"
            
        ],
        images:[
            {
                src: flowers,
                alt: "Tommy Flowers"
            },

            {
                src: tube,
                alt: "Vacuum Tube"
            }

        ]
    }




];