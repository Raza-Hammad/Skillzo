import React from "react";
import "./TrustedBy.scss";

const companies = [
	{
		name: "Facebook",
		logo: "https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/facebook2x.188a797.png",
	},
	{
		name: "Google",
		logo: "https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/google2x.06d74c8.png",
	},
	{
		name: "Netflix",
		logo: "https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/netflix2x.887e47e.png",
	},
	{
		name: "P&G",
		logo: "https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/pandg2x.6dc32e4.png",
	},
	{
		name: "PayPal",
		logo: "https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/paypal2x.22728be.png",
	},
];

const TrustedBy = () => {
	return (
		<div className="trustedBy">
			<div className="container">
				<span>Trusted by:</span>
				{companies.map((company) => (
					<img
						key={company.name}
						src={company.logo}
						alt={`${company.name} logo`}
						loading="lazy"
					/>
				))}
			</div>
		</div>
	);
};

export default TrustedBy;