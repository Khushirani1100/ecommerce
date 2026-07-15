import Image from "next/image";
import { Button } from "@/components/ui/button";
import Container from "@/components/common/Container";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Wallet,
  Pencil,
} from "lucide-react";

const recentOrders = [
  {
    id: 1,
    product: "Wireless Headphones",
    price: 89.99,
    status: "Delivered",
  },
  {
    id: 2,
    product: "Smart Watch",
    price: 129.99,
    status: "Processing",
  },
  {
    id: 3,
    product: "Gaming Mouse",
    price: 49.99,
    status: "Shipped",
  },
];

export default function ProfilePage() {
  return (
    <Container className="py-10">

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">My Profile</h1>
        <p className="mt-2 text-gray-500">
          Manage your personal information and orders.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left Sidebar */}
        <div className="space-y-6">

          <div className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="flex flex-col items-center">

              <Image
                src="https://i.pravatar.cc/300"
                alt="Profile"
                width={120}
                height={120}
                className="rounded-full border-4 border-shop_light_green"
              />

              <h2 className="mt-4 text-2xl font-bold">
                User
              </h2>

              <p className="text-gray-500">
                Patna,Bihar
              </p>

              <Button className="mt-5 w-full">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>

            </div>

          </div>

          {/* Quick Stats */}

          <div className="rounded-xl border bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-lg font-semibold">
              Account Summary
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <Package className="text-shop_light_green" />
                  <span>Total Orders</span>
                </div>

                <strong>12</strong>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <Heart className="text-red-500" />
                  <span>Wishlist</span>
                </div>

                <strong>5</strong>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <Wallet className="text-green-600" />
                  <span>Total Spent</span>
                </div>

                <strong>$842</strong>

              </div>

            </div>

          </div>

        </div>

        {/* Right Section */}

        <div className="space-y-8 lg:col-span-2">

          {/* Personal Information */}

          <div className="rounded-xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Personal Information
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="flex items-center gap-3">

                <User className="text-shop_light_green" />

                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <h3 className="font-semibold">User</h3>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <Mail className="text-shop_light_green" />

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <h3 className="font-semibold">
                    user@gmail.com
                  </h3>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <Phone className="text-shop_light_green" />

                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <h3 className="font-semibold">
                    +91 9876543210
                  </h3>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <MapPin className="text-shop_light_green" />

                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <h3 className="font-semibold">
                    Patna, Bihar
                  </h3>
                </div>

              </div>

            </div>

          </div>

          {/* Recent Orders */}

          <div className="rounded-xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Recent Orders
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b text-left">

                    <th className="py-3">Product</th>
                    <th>Price</th>
                    <th>Status</th>

                  </tr>

                </thead>

                <tbody>

                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-4 font-medium">
                        {order.product}
                      </td>

                      <td>${order.price}</td>

                      <td>
                        <span
                          className={`rounded-full px-3 py-1 text-sm ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status === "Processing"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </Container>
  );
}