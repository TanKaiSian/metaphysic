import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { axiosGet, axiosPost } from "../../shared/axios.js";
import { articlePostUrl } from "../../shared/route.js";
import { useLocation } from "react-router";

const ArticlePost = () => {
	
	const location = useLocation();
	const [articleData, setArticle] = useState(null);
	const [isLoading, setLoading] = useState(true);
	const {t} = useTranslation('common');
	const article_slug = location.pathname.split("/")[2];

    useEffect(() =>  {
        axiosPost(articlePostUrl, {slug: article_slug}, (onSuccess) => {
            if (onSuccess && onSuccess['data']) {
				console.log(onSuccess['data'])
				setArticle(onSuccess['data'])
			}
            setLoading(false);
        },
        (onFail) => {
            console.log(onFail);
            setLoading(false);
        });
    }, []);


	if(isLoading) {
		return <div className="App">Loading...</div>;
	}

	if(articleData) {
		return (
			<div className="col-md-8">
				<div className="article-container">
					<h2>{ articleData.title }</h2>
					{articleData.content.map(contentRow=>(
						<div class="row article-row">
						{contentRow.map(content=>(
							<>
							{
								content.type == 0 && 
								<>
									{
										<div className={`col-md-${(12/contentRow.length)}`}>
											<div className={`article-image ${content.style}`}>
												<img src={content.content} />
											</div>
										</div>
									}
								</>
							}
							{
								content.type == 1 && 
								<>
									{
										<div className={`col-md-${(12/contentRow.length)}`}>
											<div className={`article-paragraph ${content.style}`}>
												{content.content}
											</div>
										</div>
									}
								</>
							}
							</>
						))}
						</div>
					))}
				</div>
			</div>
		);
	}
	
};

export default ArticlePost;