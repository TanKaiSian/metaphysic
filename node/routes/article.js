let express = require('express');
let router = express.Router();

router.post('/getList', function(req, res) {
	if (req && req.body) {
        res.json(content);
	} else {
		let errMsg = 'There is an error occurred, please try again later.';
		res.status(500).send({ error: errMsg});
	}
});

router.post('/getPost/', function(req, res) {
	if (req && req.body && req.body.slug) {
        content.forEach(element => {
            element.articles.forEach(article => {
                if(article.slug == req.body.slug) {
                    res.json(article);
                }
            });
        });
		let errMsg = 'Article not found.';
		res.status(500).send({ error: errMsg});
	} else {
		let errMsg = 'There is an error occurred, please try again later.';
		res.status(500).send({ error: errMsg});
	}
});

module.exports = router;

const IMAGE_TYPE = 0;
const PARAGRAPH_TYPE = 1;

const element5 = [
    {
        'slug' : 'element_1',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'title' : 'Article 1',
        'short_description' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
        'content' : [
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'center',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                },
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'left',
                    'content' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'center',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                }
            ],
            [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'center',
                    'content' : 'https://api.triqlo.com/storage/17/website/2023/01/actual/63d0aeee74268.jpg'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'right',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                }
            ],
            [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'left',
                    'content' : 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.'
                }
            ],
            [
                {
                    'id' : 6,
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'justify',
                    'content' : 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using \'Content here, content here\', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for \'lorem ipsum\' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'left',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                },
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'left',
                    'content' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
                },
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'left',
                    'content' : 'https://api.triqlo.com/storage/17/website/2023/01/actual/63d0aeee74268.jpg'
                }
            ]
        ]
    },
    {
        'slug' : 'element_2',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'title' : 'Article 2',
        'short_description' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
        'content' : []
    },
    {
        'slug' : 'element_3',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'title' : 'Article 3',
        'short_description' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
        'content' : []
    },
    {
        'slug' : 'element_4',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'title' : 'Article 4',
        'short_description' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
        'content' : []
    }
];

const bazi = [
    {
        'slug' : 'bazi_1',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'title' : 'Article 1',
        'short_description' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
        'content' : [
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'center',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                }
            ],
            [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'center',
                    'content' : 'https://api.triqlo.com/storage/17/website/2023/01/actual/63d0aeee74268.jpg'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'right',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                }
            ],
            [
                {
                    'id' : 6,
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'justify',
                    'content' : 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using \'Content here, content here\', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for \'lorem ipsum\' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).'
                }
            ],
            [
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'left',
                    'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
                },
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'left',
                    'content' : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
                },
                {
                    'type' : IMAGE_TYPE,
                    'style' : 'left',
                    'content' : 'https://api.triqlo.com/storage/17/website/2023/01/actual/63d0aeee74268.jpg'
                }
            ]
        ]
    }
];

const content = [
    {
        'index' : 1,
        'topic_name' : '5_element',
        'img' : 'https://api.triqlo.com/storage/5/website/2022/04/actual/624db22ac9227.png',
        'description' : 'The basic substances of the material world according to the \'Theory of the Five Elements\' are Wood, Fire, Earth, Metal and Water. All material things are made of a single or a combination of the Five Elements, since these are the fundamental components.',
        'articles' : element5
    },
    {
        'index' : 2,
        'topic_name' : 'bazi',
        'img' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png',
        'description' : 'The Four Pillars of Destiny, as known as "Ba-Zi", which means "eight characters" or "eight words" in Chinese, is a Chinese astrological concept that a person\'s destiny or fate can be divined by the two sexagenary cycle characters assigned to their birth year, month, day, and hour.',
        'articles' : bazi
    }
];