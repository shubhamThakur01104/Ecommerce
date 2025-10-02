"use client"

import React, { useState } from "react";
import {
    Box,
    Title,
    Tabs,
    Card,
    TextInput,
    Select,
    Group,
    Grid,
    Text,
    Stack,
    Badge,
    Image,
    Divider,
    Radio,
    Checkbox,
    Paper,
    Container,
    Stepper,
    ActionIcon,
    Flex,
} from "@mantine/core";
import {
    IconHome,
    IconCreditCard,
    IconClipboardCheck,
    IconTruck,
    IconLock,
    IconShoppingCart,
    IconTrash,
    IconPlus,
    IconMinus,
    IconCheck,
    IconMapPin,
    IconPhone,
    IconMail,
} from "@tabler/icons-react";
import '@mantine/core/styles.css';
import Footer from "@/components/Layout/Footer.jsx";
import Navbar from "@/components/Layout/Navbar.jsx";
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, deleteFromCart } from '@/store/slices/cartSlice.js';
import ButtonComponent from '@/components/UI/Button.jsx';

const CheckoutPage = () => {
    const [activeTab, setActiveTab] = useState("address");
    const [activeStep, setActiveStep] = useState(0);
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        paymentMethod: "card",
        cardNumber: "",
        expiryDate: "",
        cvv: "",
        nameOnCard: "",
    });

    // Use real cart data from Redux store
    const orderItems = cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.images[0],
        totalPrice: item.totalPrice
    }));

    const updateItemQuantity = (id, newQuantity) => {
        if (newQuantity < 1) {
            // If quantity is less than 1, remove the item
            dispatch(deleteFromCart(id));
        } else {
            // Update the item quantity
            dispatch(updateQuantity({ id, quantity: newQuantity }));
        }
    };

    const removeItem = (id) => {
        // Completely remove the item from cart
        dispatch(deleteFromCart(id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const shipping = 0; // Free shipping
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    const handleNextStep = () => {
        if (activeStep < 2) {
            setActiveStep(activeStep + 1);
            const tabs = ["address", "payment", "review"];
            setActiveTab(tabs[activeStep + 1]);
        }
    };

    const handlePrevStep = () => {
        if (activeStep > 0) {
            setActiveStep(activeStep - 1);
            const tabs = ["address", "payment", "review"];
            setActiveTab(tabs[activeStep - 1]);
        }
    };

    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    }

    return (
        <Box>
            {/* Header */}
            <Navbar content={content} isDarkNav={false} />
            <Container size="xl" py="xl" px={"5.3rem"}>
                <Card radius="xl" p="xl" mb="xl">
                    <Group justify="space-between" align="center">
                        <Box>
                            <Title order={1} fw={700} c="dark" ff="Unbounded" size="2rem">
                                Checkout
                            </Title>
                            <Text c="dimmed" size="lg" mt="xs">
                                Complete your purchase securely
                            </Text>
                        </Box>
                        <Badge size="xl" variant="gradient" gradient={{ from: 'orange', to: 'red' }}>
                            <IconLock size={16} style={{ marginRight: 8 }} />
                            Secure Checkout
                        </Badge>
                    </Group>

                    {/* Progress Stepper */}
                    <Stepper active={activeStep} mt="xl" color="orange" size="sm">
                        <Stepper.Step
                            label="Shipping"
                            description="Enter address"
                            icon={<IconHome size={18} />}
                        />
                        <Stepper.Step
                            label="Payment"
                            description="Choose method"
                            icon={<IconCreditCard size={18} />}
                        />
                        <Stepper.Step
                            label="Review"
                            description="Confirm order"
                            icon={<IconClipboardCheck size={18} />}
                        />
                    </Stepper>
                </Card>

                <Grid gutter="xl">
                    {/* Main Content */}
                    <Grid.Col span={{ base: 12, lg: 8 }}>
                        <Tabs value={activeTab} onChange={setActiveTab} variant="none">
                            {/* Address Tab */}
                            <Tabs.Panel value="address">
                                <Card radius="xl" p="xl">
                                    <Group mb="xl">
                                        <IconMapPin size={24} color="#fd7e14" />
                                        <Title order={2} fw={600} ff="Unbounded">
                                            Shipping Address
                                        </Title>
                                    </Group>

                                    <Stack gap="lg">
                                        <Grid gutter="md">
                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                <TextInput
                                                    label="Full Name"
                                                    placeholder="Enter your full name"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                <TextInput
                                                    label="Email Address"
                                                    placeholder="john@example.com"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    leftSection={<IconMail size={16} />}
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={12}>
                                                <TextInput
                                                    label="Phone Number"
                                                    placeholder="+91 98765 43210"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    leftSection={<IconPhone size={16} />}
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={12}>
                                                <TextInput
                                                    label="Street Address"
                                                    placeholder="House number, Street name, Area"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    value={formData.address}
                                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={{ base: 12, sm: 4 }}>
                                                <TextInput
                                                    label="City"
                                                    placeholder="New Delhi"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    value={formData.city}
                                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={{ base: 12, sm: 4 }}>
                                                <Select
                                                    label="State"
                                                    placeholder="Select state"
                                                    data={[
                                                        "Delhi",
                                                        "Maharashtra",
                                                        "Karnataka",
                                                        "Tamil Nadu",
                                                        "Uttar Pradesh",
                                                        "Gujarat",
                                                        "Rajasthan",
                                                        "West Bengal",
                                                    ]}
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    searchable
                                                    value={formData.state}
                                                    onChange={(value) => setFormData({ ...formData, state: value })}
                                                />
                                            </Grid.Col>
                                            <Grid.Col span={{ base: 12, sm: 4 }}>
                                                <TextInput
                                                    label="Pincode"
                                                    placeholder="110001"
                                                    size="md"
                                                    radius="md"
                                                    withAsterisk
                                                    value={formData.pincode}
                                                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                                />
                                            </Grid.Col>
                                        </Grid>

                                        <Checkbox
                                            label="Save this address for future orders"
                                            mt="md"
                                        />
                                    </Stack>

                                    <Group justify="flex-end" mt="xl">
                                        <ButtonComponent
                                            data="Continue to Payment"
                                            onClick={handleNextStep}
                                            size="lg"
                                        />
                                    </Group>
                                </Card>
                            </Tabs.Panel>

                            {/* Payment Tab */}
                            <Tabs.Panel value="payment">
                                <Card radius="xl" p="xl">
                                    <Group mb="xl">
                                        <IconCreditCard size={24} color="#fd7e14" />
                                        <Title order={2} fw={600} ff="Unbounded">
                                            Payment Method
                                        </Title>
                                    </Group>

                                    <Stack gap="lg">
                                        <Radio.Group
                                            value={formData.paymentMethod}
                                            onChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                                        >
                                            <Stack gap="md">
                                                <Paper withBorder p="md" radius="md">
                                                    <Radio
                                                        value="card"
                                                        label="Credit/Debit Card"
                                                        description="Visa, Mastercard, RuPay"
                                                    />
                                                </Paper>
                                                <Paper withBorder p="md" radius="md">
                                                    <Radio
                                                        value="upi"
                                                        label="UPI Payment"
                                                        description="Google Pay, PhonePe, Paytm"
                                                    />
                                                </Paper>
                                                <Paper withBorder p="md" radius="md">
                                                    <Radio
                                                        value="wallet"
                                                        label="Digital Wallet"
                                                        description="Amazon Pay, Mobikwik"
                                                    />
                                                </Paper>
                                                <Paper withBorder p="md" radius="md">
                                                    <Radio
                                                        value="cod"
                                                        label="Cash on Delivery"
                                                        description="Pay when you receive"
                                                    />
                                                </Paper>
                                            </Stack>
                                        </Radio.Group>

                                        {formData.paymentMethod === "card" && (
                                            <Box mt="xl">
                                                <Title order={4} mb="md" ff="Unbounded">Card Details</Title>
                                                <Grid gutter="md">
                                                    <Grid.Col span={12}>
                                                        <TextInput
                                                            label="Card Number"
                                                            placeholder="1234 5678 9012 3456"
                                                            size="md"
                                                            radius="md"
                                                            withAsterisk
                                                            value={formData.cardNumber}
                                                            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                                        />
                                                    </Grid.Col>
                                                    <Grid.Col span={12}>
                                                        <TextInput
                                                            label="Name on Card"
                                                            placeholder="John Doe"
                                                            size="md"
                                                            radius="md"
                                                            withAsterisk
                                                            value={formData.nameOnCard}
                                                            onChange={(e) => setFormData({ ...formData, nameOnCard: e.target.value })}
                                                        />
                                                    </Grid.Col>
                                                    <Grid.Col span={6}>
                                                        <TextInput
                                                            label="Expiry Date"
                                                            placeholder="MM/YY"
                                                            size="md"
                                                            radius="md"
                                                            withAsterisk
                                                            value={formData.expiryDate}
                                                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                                                        />
                                                    </Grid.Col>
                                                    <Grid.Col span={6}>
                                                        <TextInput
                                                            label="CVV"
                                                            placeholder="123"
                                                            size="md"
                                                            radius="md"
                                                            withAsterisk
                                                            value={formData.cvv}
                                                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                                                        />
                                                    </Grid.Col>
                                                </Grid>
                                            </Box>
                                        )}
                                    </Stack>

                                    <Group justify="space-between" mt="xl">
                                        <ButtonComponent
                                            data="Back to Address"
                                            color="gray"
                                            onClick={handlePrevStep}
                                            size="lg"
                                        />
                                        <ButtonComponent
                                            data="Review Order"
                                            onClick={handleNextStep}
                                            size="lg"
                                        />
                                    </Group>
                                </Card>
                            </Tabs.Panel>

                            {/* Review Tab */}
                            <Tabs.Panel value="review">
                                <Card radius="xl" p="xl">
                                    <Group mb="xl">
                                        <IconClipboardCheck size={24} color="#fd7e14" />
                                        <Title order={2} fw={600} ff="Unbounded">
                                            Review Your Order
                                        </Title>
                                    </Group>

                                    <Grid gutter="xl">
                                        <Grid.Col span={12}>
                                            <Paper withBorder p="lg" radius="md">
                                                <Title order={4} mb="md" ff="Unbounded">Shipping Address</Title>
                                                <Text size="sm" c="dimmed">
                                                    {formData.fullName || "John Doe"}<br />
                                                    {formData.address || "123 Main Street"}<br />
                                                    {formData.city || "New Delhi"}, {formData.state || "Delhi"} {formData.pincode || "110001"}<br />
                                                    Phone: {formData.phone || "+91 98765 43210"}
                                                </Text>
                                            </Paper>
                                        </Grid.Col>

                                        <Grid.Col span={12}>
                                            <Paper withBorder p="lg" radius="md">
                                                <Title order={4} mb="md" ff="Unbounded">Payment Method</Title>
                                                <Text size="sm" c="dimmed" tt="capitalize">
                                                    {formData.paymentMethod === "card" ? "Credit/Debit Card" :
                                                        formData.paymentMethod === "upi" ? "UPI Payment" :
                                                            formData.paymentMethod === "wallet" ? "Digital Wallet" : "Cash on Delivery"}
                                                </Text>
                                                {formData.paymentMethod === "card" && formData.cardNumber && (
                                                    <Text size="xs" c="dimmed" mt="xs">
                                                        Card ending in {formData.cardNumber.slice(-4)}
                                                    </Text>
                                                )}
                                            </Paper>
                                        </Grid.Col>
                                    </Grid>

                                    <Group justify="space-between" mt="xl">
                                        <ButtonComponent
                                            data="Back to Payment"
                                            color="gray"
                                            onClick={handlePrevStep}
                                            size="lg"
                                        />
                                        <ButtonComponent
                                            data={`Place Order $${total.toFixed(2)}`}
                                            onClick={() => alert('Order placed successfully!')}
                                            size="lg"
                                        />
                                    </Group>
                                </Card>
                            </Tabs.Panel>
                        </Tabs>
                    </Grid.Col>

                    {/* Order Summary Sidebar */}
                    <Grid.Col span={{ base: 12, lg: 4 }}>
                        <Card radius="xl" p="xl" pos="sticky" top="2rem">
                            <Group mb="lg">
                                <IconShoppingCart size={24} color="#fd7e14" />
                                <Title order={3} fw={600} ff="Unbounded">
                                    Order Summary
                                </Title>
                            </Group>

                            <Stack gap="md">
                                {orderItems.map((item) => (
                                    <Paper key={item.id} withBorder p="md" radius="md">
                                        <Flex gap="md">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                w={60}
                                                h={60}
                                                radius="md"
                                            />
                                            <Box flex={1}>
                                                <Text fw={500} size="sm" lineClamp={2}>
                                                    {item.name}
                                                </Text>
                                                <Text size="xs" c="dimmed" mt="xs">
                                                    ${item.price.toFixed(2)} each
                                                </Text>
                                                <Group justify="space-between" mt="xs">
                                                    <Group gap="xs">
                                                        <ActionIcon
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                                        >
                                                            <IconMinus size={12} />
                                                        </ActionIcon>
                                                        <Text size="sm" w={30} ta="center">
                                                            {item.quantity}
                                                        </Text>
                                                        <ActionIcon
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                                        >
                                                            <IconPlus size={12} />
                                                        </ActionIcon>
                                                    </Group>
                                                    <ActionIcon
                                                        color="red"
                                                        variant="light"
                                                        size="sm"
                                                        onClick={() => removeItem(item.id)}
                                                    >
                                                        <IconTrash size={12} />
                                                    </ActionIcon>
                                                </Group>
                                            </Box>
                                        </Flex>
                                    </Paper>
                                ))}
                            </Stack>

                            <Divider my="lg" />

                            <Stack gap="xs">
                                <Group justify="space-between">
                                    <Text>Subtotal</Text>
                                    <Text>${subtotal.toFixed(2)}</Text>
                                </Group>
                                <Group justify="space-between">
                                    <Text>Shipping</Text>
                                    <Text>{shipping > 0 ? `$${shipping.toFixed(2)}` : 'Free'}</Text>
                                </Group>
                                <Group justify="space-between">
                                    <Text>Tax (18%)</Text>
                                    <Text>${tax.toFixed(2)}</Text>
                                </Group>
                                <Divider my="xs" />
                                <Group justify="space-between">
                                    <Text fw={700} size="lg">Total</Text>
                                    <Text fw={700} size="lg" c="orange">
                                        ${total.toFixed(2)}
                                    </Text>
                                </Group>
                            </Stack>

                            <Box mt="lg" p="md" bg="orange.0" radius="md">
                                <Group gap="xs">
                                    <IconTruck size={16} color="#fd7e14" />
                                    <Text size="sm" fw={500}>Free delivery</Text>
                                </Group>
                                <Text size="xs" c="dimmed" mt="xs">
                                    Expected delivery: 3-5 business days
                                </Text>
                            </Box>

                            <Text size="xs" c="dimmed" mt="md" ta="center">
                                🔒 Your payment information is secure and encrypted
                            </Text>
                        </Card>
                    </Grid.Col>
                </Grid>
            </Container>
            <Footer />
        </Box>
    );
};

export default CheckoutPage;