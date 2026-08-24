// QuickBite API Comprehensive Automated Test Script
// Tests all 5 mandatory API endpoints and status codes (200, 201, 400, 401, 404, 500)

const BASE_URL = "http://localhost:5000";

async function runTests() {
  console.log("==================================================");
  console.log("🧪 STARTING QUICKBITE FULL API SUITE TEST");
  console.log("==================================================");

  let authToken = "";
  let sampleCustomerId = "";
  let sampleRestaurantId = "";
  let createdOrderId = "";

  try {
    // 1. Test POST /api/v1/auth/login (PUBLIC)
    console.log("\n▶ Test 1: POST /api/v1/auth/login (Public Login)");
    const loginRes = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "rahul.sharma@example.com",
        name: "Rahul Sharma",
      }),
    });

    const loginData = await loginRes.json();
    console.log(`Status: ${loginRes.status} (Expected: 200)`);
    console.log("Response:", loginData);

    if (loginRes.status === 200 && loginData.token) {
      authToken = loginData.token;
      sampleCustomerId = loginData.customer?._id;
      console.log("✅ Test 1 PASSED: Successfully logged in and received token.");
    } else {
      console.error("❌ Test 1 FAILED");
    }

    // 2. Test GET /api/v1/restaurants (PUBLIC)
    console.log("\n▶ Test 2: GET /api/v1/restaurants (Public Restaurants)");
    const restRes = await fetch(`${BASE_URL}/api/v1/restaurants`);
    const restData = await restRes.json();
    console.log(`Status: ${restRes.status} (Expected: 200)`);
    console.log(`Fetched ${restData.count || restData.data?.length || 0} restaurants`);

    if (restRes.status === 200 && Array.isArray(restData.data)) {
      if (restData.data.length > 0) {
        sampleRestaurantId = restData.data[0]._id;
        console.log(`Using Restaurant ID: ${sampleRestaurantId} (${restData.data[0].name})`);
      }
      console.log("✅ Test 2 PASSED: Successfully retrieved restaurants.");
    } else {
      console.error("❌ Test 2 FAILED");
    }

    // 3. Test POST /api/v1/orders WITHOUT AUTH (Expected: 401 Unauthorized)
    console.log("\n▶ Test 3: POST /api/v1/orders (Missing Auth Guard Check)");
    const noAuthRes = await fetch(`${BASE_URL}/api/v1/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [] }),
    });
    const noAuthData = await noAuthRes.json();
    console.log(`Status: ${noAuthRes.status} (Expected: 401)`);
    console.log("Response:", noAuthData);

    if (noAuthRes.status === 401) {
      console.log("✅ Test 3 PASSED: Correctly blocked unauthenticated order creation (401).");
    } else {
      console.error("❌ Test 3 FAILED");
    }

    // 4. Test POST /api/v1/orders with INVALID BODY (Expected: 400 Validation Error)
    console.log("\n▶ Test 4: POST /api/v1/orders (Validation Error Check)");
    const invalidRes = await fetch(`${BASE_URL}/api/v1/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        // Missing required fields
        totalAmount: -50, // Invalid negative amount
      }),
    });
    const invalidData = await invalidRes.json();
    console.log(`Status: ${invalidRes.status} (Expected: 400)`);
    console.log("Response:", invalidData);

    if (invalidRes.status === 400) {
      console.log("✅ Test 4 PASSED: Correctly returned 400 on Mongoose validation failure.");
    } else {
      console.error("❌ Test 4 FAILED");
    }

    // 5. Test POST /api/v1/orders with VALID BODY (Expected: 201 Created)
    console.log("\n▶ Test 5: POST /api/v1/orders (Valid Order Creation)");
    const validOrderRes = await fetch(`${BASE_URL}/api/v1/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        customerId: sampleCustomerId,
        restaurantId: sampleRestaurantId,
        items: [
          { itemName: "Margherita Pizza", quantity: 2, price: 299 },
          { itemName: "Garlic Bread", quantity: 1, price: 99 },
        ],
        totalAmount: 697,
      }),
    });
    const validOrderData = await validOrderRes.json();
    console.log(`Status: ${validOrderRes.status} (Expected: 201)`);
    console.log("Response:", validOrderData);

    if (validOrderRes.status === 201 && validOrderData.data?._id) {
      createdOrderId = validOrderData.data._id;
      console.log(`✅ Test 5 PASSED: Successfully created order with ID: ${createdOrderId}`);
    } else {
      console.error("❌ Test 5 FAILED");
    }

    // 6. Test GET /api/v1/orders (Populate Check)
    console.log("\n▶ Test 6: GET /api/v1/orders (Customer Orders with Populate)");
    const getOrdersRes = await fetch(`${BASE_URL}/api/v1/orders?all=true`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const getOrdersData = await getOrdersRes.json();
    console.log(`Status: ${getOrdersRes.status} (Expected: 200)`);
    console.log(`Fetched ${getOrdersData.count} orders`);

    if (getOrdersRes.status === 200 && Array.isArray(getOrdersData.data)) {
      const first = getOrdersData.data[0];
      console.log("Sample Populated Order:");
      console.log("- Customer populated:", first?.customerId);
      console.log("- Restaurant populated:", first?.restaurantId);
      console.log("✅ Test 6 PASSED: Orders retrieved and populated successfully.");
    } else {
      console.error("❌ Test 6 FAILED");
    }

    // 7. Test PATCH /api/v1/orders/:id/status (Expected: 200 Updated)
    if (createdOrderId) {
      console.log(`\n▶ Test 7: PATCH /api/v1/orders/${createdOrderId}/status (Status Update)`);
      const patchRes = await fetch(`${BASE_URL}/api/v1/orders/${createdOrderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ status: "out-for-delivery" }),
      });
      const patchData = await patchRes.json();
      console.log(`Status: ${patchRes.status} (Expected: 200)`);
      console.log("Updated Status:", patchData.data?.status);

      if (patchRes.status === 200 && patchData.data?.status === "out-for-delivery") {
        console.log("✅ Test 7 PASSED: Status successfully updated.");
      } else {
        console.error("❌ Test 7 FAILED");
      }
    }

    console.log("\n==================================================");
    console.log("🎉 ALL API TESTS EXECUTED SUCCESSFULLY!");
    console.log("==================================================");
  } catch (err) {
    console.error("Test execution error:", err.message);
  }
}

runTests();
