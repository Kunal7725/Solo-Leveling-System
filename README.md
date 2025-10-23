# Solo Leveling System

A web-based fitness gamification app inspired by Solo Leveling, where users complete real-world exercises to level up their virtual character.

## Features

- **User Authentication**: Secure login/registration system
- **Level-based Progression**: Gain XP and level up by completing quests
- **Dynamic Quest System**: Daily quests with increasing difficulty
- **Stat Allocation**: Distribute stat points across Strength, Agility, Vitality, and Intelligence
- **Custom Quests**: Create personalized fitness challenges
- **Camera Integration**: Use webcam for exercise verification
- **24-hour Cooldown**: Generate new daily quests with time restrictions
- **Responsive Design**: Works on mobile, tablet, laptop, and desktop

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- Vanilla JavaScript
- LocalStorage for data persistence
- WebRTC for camera access

## Getting Started

1. Clone the repository
2. Open `login.html` in your web browser
3. Create an account or login
4. Start completing quests to level up!

## File Structure

```
solo-leveling-system/
├── index.html          # Main game interface
├── index.css           # Main styling
├── index.js            # Game logic
├── login.html          # Login/registration page
├── login.css           # Login page styling
├── login.js            # Authentication logic
└── README.md           # Project documentation
```

## How to Play

1. **Register/Login**: Create an account to save your progress
2. **Complete Quests**: Perform exercises like push-ups, sit-ups, or running
3. **Gain XP**: Each completed quest rewards experience points
4. **Level Up**: Accumulate XP to increase your level and gain stat points
5. **Allocate Stats**: Distribute points across different attributes
6. **Generate New Quests**: Get additional daily quests (24-hour cooldown)
7. **Create Custom Quests**: Design your own fitness challenges

## Quest Types

- **Push-ups**: Camera-based verification
- **Sit-ups**: Camera-based verification
- **Running**: GPS-based tracking (simulated)
- **Squats**: Camera-based verification
- **Planks**: Camera-based verification
- **Walking**: GPS-based tracking (simulated)

## Responsive Design

The application is fully responsive and optimized for:
- Mobile phones (≤480px)
- Tablets (481px-768px)
- Laptops (769px-1024px)
- Desktop computers (≥1025px)

## License

This project is open source and available under the MIT License.