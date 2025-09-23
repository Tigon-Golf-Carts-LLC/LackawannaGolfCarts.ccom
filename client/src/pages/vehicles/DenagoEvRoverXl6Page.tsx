import VehicleDetailPage from "@/components/VehicleDetailPage";
import denagoEvRoverXL6Image from "@assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg";
import { createBenefitDescription } from "@/utils/backgroundImages";

export default function DenagoEvRoverXl6Page() {
  return (
    <VehicleDetailPage
      vehicleName="DENAGO EV ROVER XL6"
      brand="DENAGO"
      series="EV ROVER"
      price="$11,995"
      image={denagoEvRoverXL6Image}
      seoTitle="DENAGO EV ROVER XL6"
      seoDescription={createBenefitDescription("Experience the DENAGO EV ROVER XL6 electric golf cart in Lackawanna County, PA - extended 6-seat configuration with premium materials and enhanced comfort.")}
      seoKeywords="DENAGO EV ROVER XL6, extended 6-seat, premium golf cart, Lackawanna County, Pennsylvania"
      canonicalUrl="https://lackawannagolfcarts.com/vehicles/denago-ev-rover-xl6"
      seats="6"
      range="50 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "Extended 6-Seat Configuration",
        "Premium Materials",
        "Enhanced Comfort",
        "Smart Technology",
        "Advanced Suspension",
        "Luxury Appointments",
        "Superior Build Quality",
        "Modern Design"
      ]}
      description="Extended 6-seat configuration with premium materials and enhanced comfort features. The DENAGO EV ROVER XL6 represents the pinnacle of family electric vehicle luxury in Atlantic County."
      tigoUrl="https://tigongolfcarts.com/denago-ev/rover-xl6/"
    />
  );
}