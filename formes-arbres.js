//LA FORME DES ARBRES DE COMPÉTENCES, changée à la main avec l'éditeur des arbres du jeu
//(Paramètres > « Éditeur des arbres », seulement quand le jeu est ouvert depuis le dossier, voir game-design/interface.md).
//Pour chaque dieu : positions = la nouvelle place de chaque compétence déplacée ([x, y] en % de l'arbre),
//ajouts = les liens ajoutés, retraits = les liens enlevés ([compétence1, compétence2]).
//Ce fichier est réécrit par le bouton « 💾 Exporter » de l'éditeur : il n'y a pas besoin de le modifier à la main.
window.FORMES_ARBRES = {
    "Déméter": {
        "positions": {
            "c9": [
                45.537,
                54.737
            ],
            "c23": [
                55.555,
                47.044
            ],
            "c24": [
                54.737,
                45.378
            ],
            "c25": [
                57.398,
                44.506
            ],
            "c26": [
                59.296,
                47.177
            ],
            "c27": [
                54.96,
                49.119
            ],
            "c28": [
                57.382,
                47.162
            ],
            "c33": [
                46.009,
                53.466
            ],
            "c34": [
                48.437,
                54.577
            ],
            "c35": [
                45.592,
                51.314
            ],
            "c37": [
                44.943,
                56.103
            ]
        },
        "ajouts": [
            [
                "c0",
                "c35"
            ],
            [
                "c24",
                "c5"
            ],
            [
                "c34",
                "c8"
            ],
            [
                "c37",
                "c9"
            ],
            [
                "c10",
                "c35"
            ],
            [
                "c23",
                "c28"
            ],
            [
                "c23",
                "c27"
            ],
            [
                "c25",
                "p4_0_1"
            ],
            [
                "c26",
                "c28"
            ],
            [
                "c33",
                "c9"
            ],
            [
                "c35",
                "c8"
            ],
            [
                "c33",
                "c35"
            ],
            [
                "c36",
                "c38"
            ]
        ],
        "retraits": [
            [
                "c0",
                "c9"
            ],
            [
                "c23",
                "c5"
            ],
            [
                "c8",
                "c9"
            ],
            [
                "c10",
                "c9"
            ],
            [
                "c35",
                "c9"
            ],
            [
                "c25",
                "c26"
            ],
            [
                "c26",
                "p4_0_1"
            ],
            [
                "c27",
                "c28"
            ],
            [
                "c33",
                "c34"
            ],
            [
                "c36",
                "c37"
            ],
            [
                "c37",
                "c38"
            ]
        ]
    }
};
