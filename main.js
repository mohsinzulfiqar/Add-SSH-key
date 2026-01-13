ssh-keygen -t rsa -b 4096 -C "csmohsinzulfiqar@gmail.com"
ssh -T git@github.com

Set global configuration:
git config --global user.name "Your Name"
git config --global user.email "your_email@example.com"

Check your configuration:
git config --global --list


If you already cloned using HTTPS:
# Navigate to your repository
cd your-repository

# Check current remote URL
git remote -v

# Change to SSH
git remote set-url origin git@github.com:username/repository.git

# Verify
git remote -v
