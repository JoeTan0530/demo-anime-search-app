import React, {useState, useEffect} from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

import { useLocation, useNavigate } from "react-router-dom";
import { apiCaller } from "../utils/general.js";

// Import the FontAwesomeIcon component
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Import specific icons
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';

import AnimeDetailsDisplay from './components/animeDetails.tsx';

const AnimeDetails = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const postData = location.state?.postData;

	const [displayDetails, setDisplayDetails] = useState({});

	useEffect(() => {
		getAnimeDetails();
	}, []);

	const getAnimeDetails = () => {
		let  getParams = {
			url: "https://api.jikan.moe/v4",
			urlParams: [
				"anime",
				postData['id']
			]
		};

		apiCaller("GET", getParams, loadAnimeDetails);
	}

	const loadAnimeDetails = (data, message) => {
		if (data.status === 200) {
			console.log(data);
			const dataDetails = data.data.data;

			const detailsImg = data['data']['data']['images']['webp'] ? data['data']['data']['images']['webp'] : data['data']['data']['images']['jpg'];

			setDisplayDetails({
				title: dataDetails['title_english'],
				japaneseTitle: dataDetails['title_japanese'],
				description: dataDetails['background'],
				rating: dataDetails['rating'],
				status: dataDetails['status'],
				imgUrl: detailsImg['image_url'],
				synopsis: dataDetails['synopsis'],
				themes: extractNameArr(dataDetails['themes']),
				genres: extractNameArr(dataDetails['genres']),
				licensors: extractNameArr(dataDetails['licensors']),
				producers: extractNameArr(dataDetails['producers']),
			});
		}
	}

	const extractNameArr = (itemsArr, valKey = "name") => {
		let tempNewArr = [];

		if (itemsArr) {
			itemsArr.forEach((value, key) => {
				tempNewArr.push(value[valKey]);
			});
		}

		return tempNewArr;
	}

	const redirectBack = () => {
		navigate("/");
	}

	return (
		<Container fluid className="page-content-container">
			<Row className="justify-content-center mx-0">
				<Col xs={12} md={8} lg={4}>
					<div className="mb-4">
						<button className="btn btn-tertiary" onClick={redirectBack}>
							<FontAwesomeIcon icon={faAngleLeft} />
							<span>Back</span>
						</button>
					</div>
					<div>
						<AnimeDetailsDisplay animeDetails={displayDetails} />
					</div>
				</Col>
			</Row>
		</Container>
	);
}

export default AnimeDetails;