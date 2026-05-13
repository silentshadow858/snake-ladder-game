"""
Snake and Ladder Game - Command Line Version
A complete implementation with game logic and interactive gameplay.
"""

import random
from typing import Dict, List, Tuple


class SnakeLadderGame:
    """Main game class for Snake and Ladder."""
    
    def __init__(self, board_size: int = 100):
        self.board_size = board_size
        self.players: Dict[str, int] = {}
        self.turn_order: List[str] = []
        self.current_player_idx = 0
        self.game_over = False
        self.winner = None
        
        # Define snakes: head position -> tail position
        self.snakes = {
            17: 4, 54: 31, 62: 18, 87: 24,
            93: 73, 95: 75, 98: 79
        }
        
        # Define ladders: bottom position -> top position
        self.ladders = {
            1: 38, 4: 14, 9: 31, 21: 42,
            28: 84, 51: 67, 72: 91, 80: 99
        }
    
    def add_player(self, name: str) -> bool:
        """Add a player to the game."""
        if name in self.players:
            return False
        self.players[name] = 0
        self.turn_order.append(name)
        return True
    
    def roll_dice(self) -> int:
        """Roll a dice (1-6)."""
        return random.randint(1, 6)
    
    def move_player(self, player_name: str, dice_value: int) -> Tuple[int, str]:
        """
        Move player and handle snakes/ladders.
        Returns: (final_position, message)
        """
        current_pos = self.players[player_name]
        new_pos = current_pos + dice_value
        
        message = f"{player_name} rolled {dice_value}! "
        
        # Check if exceeds board
        if new_pos > self.board_size:
            message += f"Rolled too high! Stays at {current_pos}"
            return current_pos, message
        
        # Check for snake
        if new_pos in self.snakes:
            snake_tail = self.snakes[new_pos]
            message += f"Landed on snake at {new_pos}! Slid down to {snake_tail}"
            new_pos = snake_tail
        # Check for ladder
        elif new_pos in self.ladders:
            ladder_top = self.ladders[new_pos]
            message += f"Found ladder at {new_pos}! Climbed to {ladder_top}"
            new_pos = ladder_top
        else:
            message += f"Moved to {new_pos}"
        
        self.players[player_name] = new_pos
        return new_pos, message
    
    def play_turn(self) -> Tuple[bool, str]:
        """
        Execute one turn.
        Returns: (game_over, message)
        """
        player = self.turn_order[self.current_player_idx]
        dice = self.roll_dice()
        pos, msg = self.move_player(player, dice)
        
        if pos == self.board_size:
            return True, f"{msg}\n🎉 {player} WON THE GAME! 🎉"
        
        self.current_player_idx = (self.current_player_idx + 1) % len(self.turn_order)
        return False, msg
    
    def get_board_state(self) -> str:
        """Get current board state as string."""
        output = "\n" + "="*60 + "\n"
        output += "BOARD STATE:\n"
        output += "="*60 + "\n"
        for player in self.turn_order:
            pos = self.players[player]
            bar = "█" * (pos // 5) + "░" * ((100 - pos) // 5)
            output += f"{player:12} [{bar}] {pos:3}/100\n"
        output += "="*60 + "\n"
        return output


def main():
    """Main game loop."""
    game = SnakeLadderGame()
    
    print("\n" + "🎮 "*15)
    print("WELCOME TO SNAKE AND LADDER GAME!")
    print("🎮 "*15 + "\n")
    
    # Get number of players
    while True:
        try:
            num_players = int(input("Enter number of players (2-4): "))
            if 2 <= num_players <= 4:
                break
            print("Please enter a number between 2 and 4!")
        except ValueError:
            print("Invalid input! Enter a number.")
    
    # Get player names
    for i in range(num_players):
        while True:
            name = input(f"Player {i+1} name: ").strip()
            if name and len(name) <= 15:
                if game.add_player(name):
                    break
                print("Player name already exists!")
            else:
                print("Invalid name! Max 15 characters.")
    
    # Start game
    print(game.get_board_state())
    input("Press Enter to start the game!")
    
    turn_count = 0
    while not game.game_over:
        turn_count += 1
        current_player = game.turn_order[game.current_player_idx]
        print(f"\n--- {current_player}'s Turn ---")
        input("Press Enter to roll dice...")
        
        game_over, message = game.play_turn()
        print(message)
        print(game.get_board_state())
        
        if game_over:
            print(f"\nGame finished in {turn_count} total turns!")
            break
    
    input("Press Enter to exit...")


if __name__ == "__main__":
    main()