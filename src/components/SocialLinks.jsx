import {social} from "../data/data.jsx";

const SocialLinks = () => {
    return (
        <ul className="social-icons">
            {social.map((item) => {
                return (
                    <li>
                        <a href={item.url}>
                            {item.icon}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
};

export default SocialLinks;