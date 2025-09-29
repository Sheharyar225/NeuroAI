// src/components/Pricing.jsx
import React, { useState } from 'react';
import { Container, Grid, Box, Text, VStack, HStack, Button, Badge, Flex, Switch } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FiCheck, FiZap, FiStar, FiAward } from 'react-icons/fi';

const MotionBox = motion(Box);

const plans = [
  {
    name: 'Starter',
    price: { monthly: 49, yearly: 39 },
    description: 'Perfect for small teams and startups',
    icon: FiZap,
    features: [
      'Up to 10,000 requests/month',
      'Basic AI models',
      'Email support',
      'Standard security',
      'Community access'
    ],
    popular: false,
    color: 'gray'
  },
  {
    name: 'Professional',
    price: { monthly: 149, yearly: 119 },
    description: 'For growing businesses',
    icon: FiStar,
    features: [
      'Up to 100,000 requests/month',
      'Advanced AI models',
      'Priority support',
      'Enhanced security',
      'API access',
      'Custom integrations'
    ],
    popular: true,
    color: 'brand'
  },
  {
    name: 'Enterprise',
    price: { monthly: 499, yearly: 399 },
    description: 'For large organizations',
    icon: FiAward,
    features: [
      'Unlimited requests',
      'Premium AI models',
      '24/7 dedicated support',
      'Enterprise security',
      'Custom model training',
      'SLA guarantee',
      'On-premise deployment'
    ],
    popular: false,
    color: 'purple'
  }
];

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <Box py={20} bg="gray.50">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">PRICING</Text>
          <Text fontSize="4xl" fontWeight="bold">Simple, Transparent Pricing</Text>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Start free and scale as you grow. No hidden fees.
          </Text>
        </VStack>

        <Flex justify="center" mb={12}>
          <HStack spacing={4}>
            <Text fontWeight="medium">Monthly</Text>
            <Switch
              size="lg"
              colorScheme="brand"
              isChecked={isYearly}
              onChange={(e) => setIsYearly(e.target.checked)}
            />
            <HStack>
              <Text fontWeight="medium">Yearly</Text>
              <Badge colorScheme="green" borderRadius="full">Save 20%</Badge>
            </HStack>
          </HStack>
        </Flex>

        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
          gap={8}
        >
          {plans.map((plan, index) => (
            <MotionBox
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <PricingCard plan={plan} isYearly={isYearly} />
            </MotionBox>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

const PricingCard = ({ plan, isYearly }) => (
  <Box
    position="relative"
    bg="white"
    borderRadius="2xl"
    p={8}
    border="2px solid"
    borderColor={plan.popular ? 'brand.500' : 'gray.200'}
    boxShadow={plan.popular ? '2xl' : 'lg'}
  >
    {plan.popular && (
      <Badge
        position="absolute"
        top={-3}
        left="50%"
        transform="translateX(-50%)"
        colorScheme="brand"
        px={4}
        py={1}
        borderRadius="full"
        fontSize="sm"
      >
        Most Popular
      </Badge>
    )}

    <VStack spacing={6} align="start">
      <Flex align="center" gap={3}>
        <Box
          w={12}
          h={12}
          bg={`${plan.color}.100`}
          borderRadius="lg"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <plan.icon size={24} color={`var(--chakra-colors-${plan.color}-500)`} />
        </Box>
        <VStack spacing={0} align="start">
          <Text fontWeight="bold" fontSize="xl">{plan.name}</Text>
          <Text fontSize="sm" color="gray.600">{plan.description}</Text>
        </VStack>
      </Flex>

      <Box>
        <Text fontSize="3xl" fontWeight="bold">
          ${isYearly ? plan.price.yearly : plan.price.monthly}
          <Text as="span" fontSize="lg" color="gray.600" fontWeight="normal">/month</Text>
        </Text>
        {isYearly && (
          <Text fontSize="sm" color="gray.600">billed annually</Text>
        )}
      </Box>

      <Button
        w="full"
        size="lg"
        colorScheme={plan.popular ? 'brand' : 'gray'}
        variant={plan.popular ? 'solid' : 'outline'}
      >
        Get Started
      </Button>

      <VStack spacing={3} align="start" w="full">
        {plan.features.map((feature, index) => (
          <HStack key={index} spacing={3}>
            <Box
              w={4}
              h={4}
              bg={`${plan.color}.500`}
              borderRadius="full"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <FiCheck size={12} color="white" />
            </Box>
            <Text fontSize="sm">{feature}</Text>
          </HStack>
        ))}
      </VStack>
    </VStack>
  </Box>
);