import React from 'react';
import { Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

interface AnimeObject {
	id: number,
	name: string,
	rating: string,
	status: string,
	imgUrl: string
}

interface AnimeListProps {
	itemList: AnimeObject[];
}

export const AnimeList: React.FC<AnimeListProps> = ({itemList}) => {
	const navigate = useNavigate();

	const redirectToDetails = (animeID) => {
		const postData = { id: animeID };
		navigate("/anime-details", { state: { postData } });
	}

	if (itemList) {
		return (
			<Row>
				{
					itemList.map((val, index) => (
						<Col key={index} xs={12} md={6} className="mb-4">
							<div>
								<div className="item-img-display cursor-pointer"  onClick={() => {redirectToDetails(val['id']);}} style={{backgroundImage: `url('${val['imgUrl']}')`}}>
								</div>
								<div className="item-title cursor-pointer" onClick={() => {redirectToDetails(val['id']);}}>
									{val['name']}
								</div>
								<div className="item-text">
									Rating: <span className="item-text-val">{val['rating']}</span>
								</div>
								<div className="item-text">
									Status: <span className="item-text-val">{val['status']}</span>
								</div>
							</div>
						</Col>
					))
				}
			</Row>
		);
	} else {
		return (
			<Row>
				<Col className="d-flex justify-content-center">
					No Results Found
				</Col>
			</Row>
		);
	}
}

export default AnimeList;
