import { services } from "@/src/data/services";
import { ServiceDetail } from "../service-view";

const service = services[0];
export const metadata = {
  title: service.name + " | EasyKids Robotics",
  description: service.summary,
};

export default function Page() {
  return <ServiceDetail service={service} />;
}