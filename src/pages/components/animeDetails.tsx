import React from "react";
import { Row, Col, Button } from "react-bootstrap";

interface AnimeDetailsObject {
	title: string;
	japaneseTitle: string;
	description: string;
	rating: string;
	status: string;
	imgUrl: string;
	synopsis: string;
	themes: string[];
	genres: string[];
	licensors: string[];
	producers: string[];
}

interface AnimeDetialsProps {
	animeDetails: AnimeDetailsObject;
}

const renderSimpleTextDisplay = (title, dataDisplay, provideHRLine = false) => {
	if (dataDisplay) {
		return (
			<>
				{provideHRLine && (<hr/>)}
				<div className="item-text mb-1">
					{title && (
						<span>{title}:</span>
					)}
					&nbsp;
					{
						Array.isArray(dataDisplay) && dataDisplay.map((val, index) => {
							return (
								<span key={title + index} className="item-text-val">{val}{index == dataDisplay.length - 1 ? "" : ", "}</span>
							);
						})
					}
					{
						!Array.isArray(dataDisplay) && (
							<span className="item-text-val">{dataDisplay}</span>
						)
					}
				</div>
			</>
		);
	} else {
		return;
	}
}

const renderParagraphItemDisplay = (title, dataDisplay) => {
	if (dataDisplay) {
		return (
			<>
				<hr/>
				<div>
					{
						title && (
							<div className="item-text-val">{title}:</div>
						)
					}
					<div className="item-text">
						{dataDisplay}
					</div>
				</div>
			</>		
		);
	} else {
		return;
	}
}

export const AnimeDetailsDisplay: React.FC<AnimeDetialsProps> = ({animeDetails}) => {

	if (animeDetails) {
		return (
			<Row>
				<Col xs={12} className="mb-4">
					<div className="d-flex justify-content-center">
						<img src={animeDetails['imgUrl']} className="h-100" />
					</div>
				</Col>
				<Col xs={12}>
					<hr/>
					<div className="item-title mb-1">
						{animeDetails['title']}
					</div>
					<div className="item-sub-title mb-3">
						{animeDetails['japaneseTitle']}
					</div>
					{renderSimpleTextDisplay("Rating", animeDetails['rating'], true)}
					{renderSimpleTextDisplay("Status", animeDetails['status'])}
					{renderSimpleTextDisplay("Themes", animeDetails['themes'])}
					{renderSimpleTextDisplay("Genres", animeDetails['genres'])}
					{renderSimpleTextDisplay("Licensors", animeDetails['licensors'])}
					{renderSimpleTextDisplay("Producers", animeDetails['producers'])}
					{renderParagraphItemDisplay("Description", animeDetails['description'])}
					{renderParagraphItemDisplay("Synopsis", animeDetails['synopsis'])}
					<div></div>
				</Col>
			</Row>
		);
	} else {
		return (
			<Row>
				<Col className="d-flex justify-content-center">
					No Data Found
				</Col>
			</Row>
		);
	}
}

export default AnimeDetailsDisplay;