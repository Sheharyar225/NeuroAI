// src/components/Testimonials.jsx
import React from 'react';
import { Container, Box, Text, VStack, HStack, Avatar, Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const MotionBox = motion(Box);

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at TechCorp',
    content: 'This AI platform reduced our processing time by 80% and improved accuracy significantly.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
    rating: 5
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of AI at InnovateLabs',
    content: 'The easiest AI integration we have ever done. The documentation and support are exceptional.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
    rating: 5
  },
  {
    name: 'Elena Rodriguez',
    role: 'Product Manager at DataFlow',
    content: 'Our customer satisfaction scores increased by 45% after implementing their recommendation engine.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
    rating: 5
  }
];

export const Testimonials = () => {
  return (
    <Box py={20} bg="white">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">TESTIMONIALS</Text>
          <Text fontSize="4xl" fontWeight="bold">Loved by Industry Leaders</Text>
        </VStack>

        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={8}
          align="center"
          justify="center"
        >
          {testimonials.map((testimonial, index) => (
            <MotionBox
              key={index}
              flex={1}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <TestimonialCard {...testimonial} />
            </MotionBox>
          ))}
        </Flex>
      </Container>
    </Box>
  );
};

const TestimonialCard = ({ name, role, content, avatar, rating }) => (
  <Box
    p={6}
    bg="white"
    borderRadius="2xl"
    border="1px solid"
    borderColor="gray.200"
    boxShadow="lg"
    position="relative"
  >
    <VStack spacing={4} align="start">
      <HStack spacing={1}>
        {[...Array(rating)].map((_, i) => (
          <Box key={i} as={FiStar} color="gold" fill="gold" />
        ))}
      </HStack>
      
      <Text color="gray.600" fontStyle="italic">"{content}"</Text>
      
      <HStack spacing={3}>
        <Avatar size="md" name={name} src={avatar} />
        <VStack spacing={0} align="start">
          <Text fontWeight="bold">{name}</Text>
          <Text fontSize="sm" color="gray.600">{role}</Text>
        </VStack>
      </HStack>
    </VStack>
  </Box>
);