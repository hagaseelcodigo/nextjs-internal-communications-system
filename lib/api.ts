import axios from "axios";

const get = (url: string) => axios.get(url).then((res) => res.data);

export default get;