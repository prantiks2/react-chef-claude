import chefClaudeIcon from '../assets/images/chef-claude-icon.png'

export function Header() {
    return (
        <header>
            <img src={chefClaudeIcon} alt="chef-claude-icon" />
            <span>Chef Claude</span>
        </header>
    );
}