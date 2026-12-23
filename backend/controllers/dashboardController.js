import Product from "../models/Product.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import Enquiry from "../models/Enquiry.js";
import Order from "../models/Order.js";
import { todayUTC } from "../utils/validators.js";

// GET /api/dashboard/stats
export const getStats = async (req, res) => {
  try {
    const liveJobFilter = {
      status: "open",
      $or: [{ lastDate: null }, { lastDate: { $gte: todayUTC() } }],
    };

    const [
      products,
      activeProducts,
      outOfStock,
      jobsTotal,
      jobsLive,
      applicationsTotal,
      applicationsNew,
      enquiriesTotal,
      enquiriesNew,
      ordersTotal,
      ordersNew,
      recentApplications,
      recentEnquiries,
      recentOrders,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ isActive: true }),
      Product.countDocuments({ inStock: false }),
      Job.countDocuments(),
      Job.countDocuments(liveJobFilter),
      Application.countDocuments(),
      Application.countDocuments({ status: "new" }),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "new" }),
      Order.countDocuments(),
      Order.countDocuments({ status: "new" }),
      Application.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name jobTitle position status createdAt")
        .lean(),
      Enquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name type subject status createdAt")
        .lean(),
      Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("orderNumber customerName total status createdAt")
        .lean(),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        products: { total: products, active: activeProducts, outOfStock },
        jobs: { total: jobsTotal, live: jobsLive },
        applications: { total: applicationsTotal, new: applicationsNew },
        enquiries: { total: enquiriesTotal, new: enquiriesNew },
        orders: { total: ordersTotal, new: ordersNew },
      },
      recent: {
        applications: recentApplications,
        enquiries: recentEnquiries,
        orders: recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};